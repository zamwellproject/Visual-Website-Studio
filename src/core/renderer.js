function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function safeLink(value = "") {
  const target=String(value).trim();
  return target.startsWith("#")||target.startsWith("/")||/^(https?:|mailto:|tel:)/i.test(target)?target:"#";
}
function safeImageSource(value = "") {
  const source=String(value).trim();
  return /^(https?:\/\/|data:image\/(png|jpeg|webp|gif);base64,)/i.test(source)?source:"";
}
export function renderBlock(block,selectedId=null) {
  const selected=block.id===selectedId?" selected":"";
  const style=`style="background:${escapeHTML(block.background||"#ffffff")};color:${escapeHTML(block.color||"#20211f")};text-align:${escapeHTML(block.textAlign||"left")};padding-top:${Number(block.paddingTop??48)}px;padding-bottom:${Number(block.paddingBottom??48)}px"`;
  let content="";
  switch(block.type){
    case "hero":
      content=`<div class="site-hero" ${style}><div class="hero-layout"><div class="hero-copy"><span class="hero-eyebrow">${escapeHTML(block.eyebrow||"")}</span><h1>${escapeHTML(block.title)}</h1><p>${escapeHTML(block.body)}</p><a class="site-cta" href="${escapeHTML(safeLink(block.buttonUrl||"#"))}">${escapeHTML(block.button)}</a></div><div class="hero-art" aria-hidden="true"><div class="hero-art-top"><span>${escapeHTML(block.artLabel||"N° 01")}</span><span>EST. 2026</span></div><div class="hero-art-shape"><span>${escapeHTML(block.artWord||"FORM")}</span></div><div class="hero-art-bottom"><span>OBJECTS<br>FOR LIVING</span><span>01 / 04</span></div></div></div></div>`;break;
    case "text":
      content=`<div class="site-text" ${style}><span class="content-eyebrow">${escapeHTML(block.eyebrow||"OUR APPROACH")}</span><h2>${escapeHTML(block.title)}</h2><p>${escapeHTML(block.body)}</p></div>`;break;
    case "features":
      content=`<div class="site-features" ${style}><div class="features-heading"><span class="content-eyebrow">THE DETAILS</span><h2>${escapeHTML(block.title)}</h2></div><div class="feature-grid">${(block.items||[]).map((item,index)=>`<article class="feature-card"><span class="feature-index">0${index+1}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.body)}</p></article>`).join("")}</div></div>`;break;
    case "image":{
      const source=safeImageSource(block.imageUrl);
      content=`<div class="site-image" ${style}>${source?`<img class="content-image" src="${escapeHTML(source)}" alt="${escapeHTML(block.imageAlt||block.title||"")}">`:`<div class="image-placeholder">${escapeHTML(block.title)} — add an image in Properties</div>`}</div>`;break;
    }
    case "footer":
      content=`<div class="site-footer" ${style}><div><strong>${escapeHTML(block.title)}</strong><p>${escapeHTML(block.body)}</p></div><span class="footer-mark">N / 01</span></div>`;break;
    default:content=`<div class="site-text" ${style}><p>Unsupported section</p></div>`;
  }
  const width=Number(block.widthPercent||100),height=Number(block.minHeight||0);
  const objectStyle=`style="width:${Math.max(30,Math.min(100,width))}%;min-height:${Math.max(0,height)}px;transform:translate(${Number(block.offsetX||0)}px,${Number(block.offsetY||0)}px)" data-offset-x="${Number(block.offsetX||0)}" data-offset-y="${Number(block.offsetY||0)}"`;
  const controls=selectedId===block.id?`<div class="canvas-selection-tools"><span class="selection-name">${escapeHTML(block.type)}</span><button type="button" class="move-handle" data-move="true" aria-label="Move object">MOVE</button><button type="button" class="resize-handle handle-right" data-resize="x" aria-label="Resize width"></button><button type="button" class="resize-handle handle-bottom" data-resize="y" aria-label="Resize height"></button><button type="button" class="resize-handle handle-corner" data-resize="both" aria-label="Resize width and height"></button></div>`:"";
  return `<section class="site-section${selected}" data-block-id="${escapeHTML(block.id)}" draggable="true"><div class="canvas-object" data-object-id="${escapeHTML(block.id)}" ${objectStyle}>${content}${controls}</div></section>`;
}
export function renderCanvas(project,selectedId){return project.blocks.map(block=>renderBlock(block,selectedId)).join("");}
