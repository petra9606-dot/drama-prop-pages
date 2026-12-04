const pharaohHistory = new Map([
  ["10.11 18:42", "12.20 18:42"],
  ["10.11 14:07", "12.20 14:07"],
  ["10.10 16:55", "12.19 16:55"],
  ["10.10 10:12", "12.19 10:12"],
  ["10.09 15:30", "12.18 15:30"],
  ["10.09 09:48", "12.18 09:48"],
  ["10.13 16:32", "12.20 21:10"],
  ["10월 2차 수당", "12월 2차 수당"]
]);

function dateStaffRecord() {
  const hireDate = "2026년 06월 20일";
  const setText = (node, value) => {
    if (node && node.textContent !== value) node.textContent = value;
  };

  function refreshHireDate() {
    setText(document.getElementById("tJoin"), hireDate);
    const label = Array.from(document.querySelectorAll("td.mut"))
      .find(cell => cell.textContent.trim() === "입사일");
    setText(label?.nextElementSibling?.querySelector("b"), hireDate);
  }

  document.addEventListener("DOMContentLoaded", () => {
    refreshHireDate();
    new MutationObserver(refreshHireDate).observe(document.body, {
      subtree: true, childList: true, characterData: true
    });
  });
}

function replaceArticleDate(html, monthDay, headlineDate) {
  return html.replaceAll("2026년 10월 12일 월요일", headlineDate)
    .replaceAll("2026.10.12", `2022.${monthDay}`);
}

function dateDaeyoungArticle(html) {
  return html.replaceAll("2026년 11월 11일 수요일", "2027년 4월 20일 화요일")
    .replaceAll("2026.11.11", "2027.04.20")
    .replace("const now = new Date();", "const now = new Date(Date.UTC(2027, 3, 20, 16, 1));")
    .replace(/^(?:const stamp = |\$\('today'\)\.textContent = ).*$/gm, line =>
      line.replace(/\b(d|now)\.get(FullYear|Month|Date|Day|Hours|Minutes)\(\)/g, "$1.getUTC$2()"));
}

export function applyUploadSceneDates(html, key) {
  const [project, part, scene, file] = key.split("/");
  if (project !== "pyramid" || !file) return html;

  if (part === "part2" && scene === "scene-28") {
    if (file.endsWith("-jbk-bank-pharaoh_3.html")) {
      for (const [oldValue, newValue] of pharaohHistory) html = html.replaceAll(oldValue, newValue);
    }
    if (file.endsWith("-janghoon-records-delete-pc_2.html")) {
      return html.replace(/<\/body\s*>/i, `<script>(${dateStaffRecord.toString()})();</script>$&`);
    }
  }

  if (part === "part4" && scene === "scene-18" && file.endsWith("-Goole검색.html")) {
    return replaceArticleDate(html, "02.07", "2022년 2월 7일 월요일");
  }
  if (part === "part4" && scene === "scene-42" && file.endsWith("-조폭검색.html")) {
    return replaceArticleDate(html, "10.12", "2022년 10월 12일 수요일");
  }
  if (part === "part6" && scene === "scene-44" && file.endsWith("-daeyoung-article_1.html")) {
    return dateDaeyoungArticle(html);
  }
  return html;
}
