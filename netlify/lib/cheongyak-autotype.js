// Scene 1-4 (촬영용): 당첨번호 칸에 아무 키나 눌러도 정해진 번호가 한 글자씩 입력되게 한다.
// 관리자가 교체한 HTML에도 적용되도록 edge function 에서 </body> 앞에 끼워 넣는다.
export const CHEONGYAK_PRESET = ["K12", "99551"];

const SCRIPT = `<script data-dw-autotype>
(function () {
  if (window.__dwAutoType) return; window.__dwAutoType = true;
  var PRESET = ${JSON.stringify(CHEONGYAK_PRESET)};
  var lastKey = 0; // 키보드 keydown 으로 이미 한 글자 넣었는지 구분
  function noKey() { return Date.now() - lastKey > 80; }

  function getFields() {
    var a = document.getElementById('input-win-first');
    var b = document.getElementById('input-win-second');
    if (a && b) return [a, b];
    var form = document.getElementById('lookup-form') || document.querySelector('form');
    if (!form) return null;
    var list = form.querySelectorAll('input[type="text"], input:not([type])');
    return list.length >= 2 ? [list[0], list[1]] : null;
  }
  function idx(el) { var f = getFields(); return f ? f.indexOf(el) : -1; }
  function count(i, f) { var v = f[i].value, n = 0; while (n < v.length && n < PRESET[i].length && v[n] === PRESET[i][n]) n++; return n; }
  function setCount(i, n, f) { f[i].value = PRESET[i].slice(0, n); }
  function typeNext(i, f) {
    var n = count(i, f);
    if (n < PRESET[i].length) {
      setCount(i, n + 1, f);
      if (i === 0 && n + 1 === PRESET[0].length) f[1].focus();
    } else if (i === 0) { f[1].focus(); typeNext(1, f); }
  }
  function del(i, f) {
    var n = count(i, f);
    if (n > 0) setCount(i, n - 1, f);
    else if (i === 1) { f[0].focus(); del(0, f); }
  }
  function sync(i, f) { setCount(i, count(i, f), f); }

  document.addEventListener('keydown', function (e) {
    var f = getFields(); var i = f ? f.indexOf(e.target) : -1;
    if (i < 0) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter') {
      // 입력한 다음 엔터를 누르면 조회하기 버튼을 누른 것처럼 조회한다.
      e.preventDefault(); e.stopImmediatePropagation();
      if (e.isComposing || e.repeat) return;
      var form = e.target.form;
      var btns = [].slice.call((form || document).querySelectorAll('button'));
      var go = btns.filter(function (b) { return /조회하기/.test(b.textContent || ''); })[0] || (form && form.querySelector('[type="submit"]'));
      if (go) go.click(); else if (form && form.requestSubmit) { fillAll(); form.requestSubmit(); }
      return;
    }
    if (['Tab', 'Escape', 'Home', 'End'].indexOf(e.key) >= 0 || e.key.indexOf('Arrow') === 0) return;
    e.preventDefault(); e.stopImmediatePropagation(); lastKey = Date.now();
    if (e.key === 'Backspace' || e.key === 'Delete') del(i, f);
    else if (e.key.length === 1 || e.key === 'Process' || e.key === 'Unidentified') typeNext(i, f);
  }, true);

  document.addEventListener('beforeinput', function (e) {
    var f = getFields(); var i = f ? f.indexOf(e.target) : -1;
    if (i < 0) return;
    if (e.inputType && e.inputType.indexOf('insert') === 0 && e.cancelable) {
      e.preventDefault();
      if (noKey()) typeNext(i, f); // keydown 없이 글자만 들어오는 키보드(모바일 등)
    } else if (e.inputType && e.inputType.indexOf('delete') === 0 && e.cancelable && noKey()) {
      e.preventDefault(); del(i, f);
    }
  }, true);

  document.addEventListener('input', function (e) {
    var f = getFields(); var i = f ? f.indexOf(e.target) : -1;
    if (i < 0 || e.isComposing) return;
    // 한글 입력기·모바일 키보드로 끼어든 글자는 지우고 정해진 번호만 남긴다.
    var extra = f[i].value.length > count(i, f);
    sync(i, f);
    if (extra && noKey()) typeNext(i, f);
  }, true);

  document.addEventListener('compositionend', function (e) {
    var f = getFields(); var i = f ? f.indexOf(e.target) : -1;
    if (i >= 0) setTimeout(function () { sync(i, f); }, 0);
  }, true);

  document.addEventListener('paste', function (e) {
    var f = getFields(); var i = f ? f.indexOf(e.target) : -1;
    if (i < 0) return;
    e.preventDefault(); typeNext(i, f);
  }, true);

  // 조금이라도 입력했으면 조회할 때 나머지 자리까지 채운다.
  function fillAll() {
    var f = getFields(); if (!f) return;
    if (f[0].value || f[1].value) { setCount(0, PRESET[0].length, f); setCount(1, PRESET[1].length, f); }
  }
  document.addEventListener('submit', fillAll, true);
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('button');
    if (btn && /조회하기/.test(btn.textContent || '')) fillAll();
  }, true);

  function init() { var f = getFields(); if (f) f.forEach(function (x) { x.setAttribute('spellcheck', 'false'); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
</script>`;

export function injectCheongyakAutoType(html) {
  // 업로드본에 예전 번호의 자동 입력 코드가 들어 있어도 항상 최신 번호로 바꿔 끼운다.
  html = html.replace(/<script data-dw-autotype>[\s\S]*?<\/script>/g, "");
  return /<\/body>/i.test(html) ? html.replace(/<\/body>/i, SCRIPT + "</body>") : html + SCRIPT;
}
