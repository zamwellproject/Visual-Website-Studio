function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function safeLink(value = "") {
  const target = String(value).trim();
  return target.startsWith("#") || target.startsWith("/") || /^(https?:|mailto:|tel:)/i.test(target) ? target : "#";
}
function safeImageSource(value = "") {
  const source = String(value).trim();
  return /^(https?:\/\/|data:image\/(png|jpeg|webp|gif);base64,)/i.test(source) ? source : "";
}
export function renderBlock(block, selectedId = null) {
  const selected = block.id === selectedId ? " selected" : "";
  const tag = `<span class="section-tag">${escapeHTML(block.type)}</span>`;
  const style = `style="background:${escapeHTML(block.background || "#ffffff")};color:${escapeHTML(block.color || "#20211f")};text-align:${escapeHTML(block.textAlign || "left")};padding-top:${Number(block.paddingTop ?? 48)}px;padding-bottom:${Number(block.paddingBottom ?? 48)}px"`;
  let content = "";
  switch (block.type) {
    case "hero": content = `<div class="site-hero" ${style}><h1>${escapeHTML(block.title)}</h1><p>${escapeHTML(block.body)}</p><a class="site-cta" href="${escapeHTML(safeLink(block.buttonUrl || "#"))}">${escapeHTML(block.button)}</a></div>`; break;
    case "text": content = `<div class="site-text" ${style}><h2>${escapeHTML(block.title)}</h2><p>${escapeHTML(block.body)}</p></div>`; break;
    case "features": content = `<div class="site-features" ${style}><h2>${escapeHTML(block.title)}</h2><div class="feature-grid">${(block.items || []).map(item => `<article class="feature-card"><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.body)}</p></article>`).join("")}</div></div>`; break;
    case "image": {
      const source = safeImageSource(block.imageUrl);
      content = `<div class="site-image" ${style}>${source ? `<img class="content-image" src="${escapeHTML(source)}" alt="${escapeHTML(block.imageAlt || block.title || "")}">` : `<div class="image-placeholder">${escapeHTML(block.title)} — add an image in Properties</div>`}</div>`;
      break;
    }
    case "footer": content = `<div class="site-footer" ${style}><strong>${escapeHTML(block.title)}</strong><p>${escapeHTML(block.body)}</p></div>`; break;
    default: content = `<div class="site-text" ${style}><p>Unsupported section</p></div>`;
  }
  return `<section class="site-section${selected}" data-block-id="${escapeHTML(block.id)}" draggable="true">${tag}${content}</section>`;
}
export function renderCanvas(project, selectedId) { return project.blocks.map(block => renderBlock(block, selectedId)).join(""); }
