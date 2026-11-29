// 사이트 입장 비밀번호 화면.
// 멤버(DISOLVE_SITE_PASSWORD) / 손님(DISOLVE_GUEST_PASSWORD) 비밀번호 중 하나를 넣어야 사이트를 볼 수 있다.
//  - "비밀번호 기억하기"를 끄면: 브라우저를 닫을 때까지만
//  - 켜면: 멤버는 계속(1년), 손님은 하루
// 프리비즈 전용(DISOLVE_PREVIZ_PASSWORD)으로 들어오면 /previz/ 만 볼 수 있다.
//  - 다른 페이지 주소로 들어가면 /previz/ 로 돌려보내고, 그 밖의 파일은 403
// /admin/ 은 자체 관리자 로그인이 있으므로 그대로 열어 둔다.
import { getStore } from "@netlify/blobs";
import { gateEnabled, gateKind, matchPassword, makeSiteCookie, clearSiteCookie, previzPathOK, PREVIZ_HOME } from "../lib/site-gate-edge.js";

const OPEN = [/^\/admin(\/|$)/, /^\/sw\.js$/, /^\/robots\.txt$/, /^\/favicon\.ico$/];
const MAX_FAILS = 10;               // 같은 IP에서
const LOCK_WINDOW = 15 * 60 * 1000; // 15분 안에 10번 틀리면 잠시 잠금

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeNext = (n) => (typeof n === "string" && n.startsWith("/") && !n.startsWith("//") && !n.startsWith("/__gate") ? n : "/");

function page(next, msg = "", status = 401) {
  const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>DisolveWorks</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;
background:#0e1424;color:#e7ecf6;font-family:'Apple SD Gothic Neo','Malgun Gothic',system-ui,sans-serif}
.card{width:100%;max-width:340px;background:#18213a;border:1px solid #2c3a5e;border-radius:16px;padding:28px 24px;
box-shadow:0 18px 50px rgba(0,0,0,.45)}
h1{font-size:15px;letter-spacing:.24em;color:#9fb0d4;font-weight:700;margin-bottom:6px}
p{font-size:13px;color:#8a97b5;margin-bottom:18px}
input[type=password]{width:100%;padding:13px 14px;font-size:20px;letter-spacing:.35em;text-align:center;border-radius:10px;
border:1px solid #3a4d78;background:#0f1628;color:#fff;outline:none}
input[type=password]:focus{border-color:#6f8fe0;box-shadow:0 0 0 3px rgba(111,143,224,.25)}
.remember{display:flex;align-items:center;gap:8px;margin-top:14px;font-size:13px;color:#b8c3dc;cursor:pointer;user-select:none}
.remember input{width:17px;height:17px;accent-color:#4a6fd1}
button{margin-top:14px;width:100%;padding:12px;border:0;border-radius:10px;background:#4a6fd1;color:#fff;
font-size:15px;font-weight:700;cursor:pointer}
button:hover{background:#5a7fe0}
.err{margin-top:12px;font-size:13px;color:#ff8a8a;min-height:18px}
</style></head><body>
<form class="card" method="post" action="/__gate" autocomplete="off">
<h1>DISOLVEWORKS</h1>
<p>비밀번호를 입력해야 볼 수 있는 사이트입니다.</p>
<input name="password" type="password" inputmode="numeric" autofocus required aria-label="비밀번호">
<label class="remember"><input type="checkbox" name="remember" value="1" checked> 비밀번호 기억하기</label>
<input type="hidden" name="next" value="${esc(next)}">
<button type="submit">입장</button>
<div class="err">${esc(msg)}</div>
</form></body></html>`;
  return new Response(html, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow, noarchive" }
  });
}

async function failState(ip) {
  try {
    const s = getStore({ name: "disolveworks-gate" });
    const key = "fail/" + (ip || "unknown").replace(/[^0-9a-fA-F:.]/g, "_");
    const v = (await s.get(key, { type: "json" })) || { n: 0, at: 0 };
    if (Date.now() - v.at > LOCK_WINDOW) { v.n = 0; v.at = Date.now(); }
    return { s, key, v };
  } catch { return null; }
}

export default async (request, context) => {
  if (!gateEnabled()) return; // 비밀번호 환경변수가 하나도 없으면 잠금 기능 꺼짐

  const url = new URL(request.url);

  if (url.pathname === "/__gate") {
    if (request.method === "GET" && url.searchParams.has("logout")) {
      return new Response(null, { status: 303, headers: { Location: "/", "Set-Cookie": clearSiteCookie(), "Cache-Control": "no-store" } });
    }
    if (request.method !== "POST") return page(safeNext(url.searchParams.get("next")), "", 200);

    const form = await request.formData().catch(() => null);
    const next = safeNext(form?.get("next"));
    const st = await failState(context?.ip);
    if (st && st.v.n >= MAX_FAILS) return page(next, "시도가 너무 많습니다. 잠시 후 다시 시도해 주세요.", 429);

    const kind = form ? matchPassword(form.get("password")) : "";
    if (kind) {
      if (st && st.v.n) { try { await st.s.delete(st.key); } catch {} }
      const remember = form.get("remember") === "1";
      const to = kind === "p" && !previzPathOK(new URL(next, url).pathname) ? PREVIZ_HOME : next;
      return new Response(null, { status: 303, headers: { Location: to, "Set-Cookie": await makeSiteCookie(kind, remember), "Cache-Control": "no-store" } });
    }
    if (st) { st.v.n += 1; try { await st.s.setJSON(st.key, st.v); } catch {} }
    await new Promise((r) => setTimeout(r, 600));
    return page(next, "비밀번호가 올바르지 않습니다.");
  }

  if (OPEN.some((r) => r.test(url.pathname))) return;
  const kind = await gateKind(request);
  if (kind && kind !== "p") return; // 멤버·손님: 전부 통과

  const accept = request.headers.get("accept") || "";
  const isPage = request.method === "GET" && accept.includes("text/html");

  if (kind === "p") {
    if (!previzPathOK(url.pathname)) {
      if (isPage) return new Response(null, { status: 303, headers: { Location: PREVIZ_HOME, "Cache-Control": "no-store" } });
      return new Response("Forbidden", { status: 403, headers: { "Cache-Control": "no-store" } });
    }
    // 프리비즈 목록에서 다른 페이지(피라밋)로 가는 링크는 빼고 보여 준다
    if (/^\/previz\/?(index\.html)?$/.test(url.pathname)) {
      const res = await context.next();
      if (!(res.headers.get("content-type") || "").includes("text/html")) return res;
      const html = (await res.text()).replace(/<a class="back" href="\/pyramid\/">[\s\S]*?<\/a>/, "");
      const h = new Headers(res.headers); h.delete("content-length"); h.set("Cache-Control", "no-store");
      return new Response(html, { status: res.status, headers: h });
    }
    return;
  }

  // 입장 전: 페이지 이동이면 입장 화면, 그 밖의 파일 요청은 그냥 401

  if (isPage) return page(url.pathname + url.search);
  return new Response("Unauthorized", { status: 401, headers: { "Cache-Control": "no-store" } });
};

export const config = { path: "/*" };
