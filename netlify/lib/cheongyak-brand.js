// Keep the administrator's scene layout and interaction scripts while removing
// obsolete agency-specific labels from an uploaded copy of the scene 1-4 HTML.
export function renameCheongyakHome(html) {
  return html
    .replace(/<span class="sub-tag">\s*CHEONGYAK NURI\s*<\/span>/gi, "")
    .replace(/한빛주택[ \t]*/g, "")
    .replace(/CHEONGYAK\s+NURI/gi, "")
    .replace(/(?:Copyright\s*©\s*)?HANBIT HOUSING(?: AGENCY)?\.?\s*/gi, "")
    // 하단 저작권·안내 문구는 촬영 화면에서 뺀다.
    .replace(/[ \t]*<p class="copyright"[^>]*>\s*All Rights Reserved\.?\s*<\/p>\s*/gi, "")
    .replace(/[ \t]*<p class="copyright"[^>]*>\s*드라마 촬영용 가상 화면[^<]*<\/p>\s*/g, "");
}
