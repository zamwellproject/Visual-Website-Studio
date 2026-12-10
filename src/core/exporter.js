import { renderBlock } from "./renderer.js";
const exportCSS = `
*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#20211f}
.site-section{position:relative}.site-hero{padding:88px 8%;background:#edf2ed;text-align:left}
.site-hero h1{max-width:690px;margin:0 0 17px;font-size:clamp(34px,5vw,62px);line-height:1.04;letter-spacing:-2.5px}
.site-hero p{max-width:530px;margin-bottom:25px;color:#626c64;font-size:15px;line-height:1.7}
.site-cta{display:inline-block;padding:12px 18px;border-radius:5px;background:#285c4d;color:#fff;text-decoration:none;font-size:11px;font-weight:700}
.site-text{padding:42px 8%}.site-text h2,.site-features h2{margin-bottom:12px;font-size:30px;letter-spacing:-1px}
.site-text p{max-width:690px;color:#6d746e;line-height:1.8}.site-features{padding:50px 8%}
.feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:25px}
.feature-card{padding:19px;border:1px solid #e7eae5;border-radius:7px;background:#fff}
.feature-card h3{margin:0 0 8px;font-size:13px}.feature-card p{margin:0;color:#747b74;font-size:11px;line-height:1.6}
.site-image{padding:38px 8%}.content-image{display:block;width:100%;height:auto;max-height:720px;object-fit:cover;border-radius:4px}
.image-placeholder{min-height:210px;display:grid;place-items:center;background:#eef1ec;color:#7d887e;font-size:12px}
.site-footer{padding:30px 8%;background:#202b25;color:#fff;font-size:11px}
@media(max-width:650px){.feature-grid{grid-template-columns:1fr}.site-hero{padding:55px 7%}.site-hero h1{font-size:38px}}
`;
function escapeAttr(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
export function buildExport(project) {
  const body = project.blocks.map(block => renderBlock(block).replace(/<span class="section-tag">[\s\S]*?<\/span>/, "")).join("\n");
  const title = escapeAttr(project.name || "Website");
  const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${title}"><title>${title}</title><link rel="stylesheet" href="styles.css"></head><body>${body}</body></html>`;
  return { html, css: exportCSS };
}
export function downloadFile(filename, content, mime="text/plain") {
  const blob = new Blob([content],{type:`${mime};charset=utf-8`});
  const url = URL.createObjectURL(blob); const link=document.createElement("a");
  link.href=url;link.download=filename;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
