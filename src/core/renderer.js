function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
export function renderBlock(block, selectedId = null) {
  const selected = block.id === selectedId ? " selected" : "";
  const tag = `<span class="section-tag">${escapeHTML(block.type)}</span>`;
  const style = `style="background:${escapeHTML(block.background || "#ffffff")};color:${escapeHTML(block.color || "#20211f")}"`;
  let content = "";
  switch (block.type) {
    case "hero": content = `<div class="site-hero" ${style}><h1>${escapeHTML(block.title)}</h1><p>${escapeHTML(block.body)}</p><a class="site-cta" href="#">${escapeHTML(block.button)}</a></div>`; break;
    case "text": content = `<div class="site-text" ${style}><h2>${escapeHTML(block.title)}</h2><p>${escapeHTML(block.body)}</p></div>`; break;
    case "features": content = `<div class="site-features" ${style}><h2>${escapeHTML(block.title)}</h2><div class="feature-grid">${(block.items || []).map(item => `<article class="feature-card"><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.body)}</p></article>`).join("")}</div></div>`; break;
    case "image": content = `<div class="site-image" ${style}><div class="image-placeholder">${escapeHTML(block.title)} — image area</div></div>`; break;
    case "footer": content = `<div class="site-footer" ${style}><strong>${escapeHTML(block.title)}</strong><p>${escapeHTML(block.body)}</p></div>`; break;
    default: content = `<div class="site-text" ${style}><p>Unsupported section</p></div>`;
  }
  return `<section class="site-section${selected}" data-block-id="${escapeHTML(block.id)}">${tag}${content}</section>`;
}
export function renderCanvas(project, selectedId) { return project.blocks.map(block => renderBlock(block, selectedId)).join(""); }
