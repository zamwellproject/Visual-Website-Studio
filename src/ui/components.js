import { blockCatalog } from "../data/blocks.js";
function escapeHTML(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(value=""){return escapeHTML(value);}
export function renderComponentList(container,onAdd,query=""){
 const filtered=blockCatalog.filter(item=>item.label.toLowerCase().includes(query.toLowerCase()));
 container.innerHTML=filtered.map(item=>'<button class="component-item" data-add-type="'+item.type+'" title="'+escapeAttr(item.description)+'"><span class="component-symbol">'+item.symbol+'</span><span>'+item.label+'</span></button>').join("");
 container.querySelectorAll("[data-add-type]").forEach(button=>button.addEventListener("click",()=>onAdd(button.dataset.addType)));
}
export function renderProperties(container,block,onUpdate,onDelete,onMove){
 if(!block){container.innerHTML='<div class="empty-properties"><div class="empty-icon">↖</div><strong>Select an element</strong><p>Choose a section on the canvas to edit its content and style.</p></div>';return;}
 const textField=(key,label,value,multiline=false)=>'<label class="property-field"><span>'+label+'</span>'+(multiline?'<textarea class="property-input property-textarea" data-property="'+key+'">'+escapeHTML(value||"")+'</textarea>':'<input class="property-input" data-property="'+key+'" value="'+escapeAttr(value||"")+'">')+'</label>';
 const colorField=(key,label,value)=>'<label class="property-field"><span>'+label+'</span><input class="property-input color-input" type="color" data-property="'+key+'" value="'+escapeAttr(value||"#ffffff")+'"></label>';
 let fields=textField("title","Title",block.title);
 if(["hero","text"].includes(block.type))fields=textField("eyebrow","Eyebrow / label",block.eyebrow||"")+fields;
 if(["hero","text","footer"].includes(block.type))fields+=textField("body","Description",block.body,true);
 if(block.type==="hero")fields+=textField("button","Button label",block.button)+textField("buttonUrl","Button link",block.buttonUrl||"#");
 if(block.type==="image")fields+='<label class="property-field"><span>Image file (JPG, PNG, WebP or GIF; max 1.2 MB)</span><input class="property-input file-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" data-image-file></label>'+textField("imageUrl","Image URL",block.imageUrl||"")+textField("imageAlt","Alternative text",block.imageAlt||"");
 if(block.type==="features")fields+=(block.items||[]).map((item,index)=>'<div class="property-field"><span>Feature '+(index+1)+' title</span><input class="property-input" data-item-index="'+index+'" data-item-key="title" value="'+escapeAttr(item.title)+'"></div><div class="property-field"><span>Feature '+(index+1)+' description</span><textarea class="property-input property-textarea" data-item-index="'+index+'" data-item-key="body">'+escapeHTML(item.body)+'</textarea></div>').join("");
 fields+=colorField("background","Background",block.background)+colorField("color","Text color",block.color);
 fields+='<label class="property-field"><span>Text alignment</span><select class="property-input" data-property="textAlign"><option value="left" '+((block.textAlign||"left")==="left"?"selected":"")+'>Left</option><option value="center" '+(block.textAlign==="center"?"selected":"")+'>Center</option><option value="right" '+(block.textAlign==="right"?"selected":"")+'>Right</option></select></label>';
 const width=block.widthPercent||100;
 fields+='<div class="property-group"><h3>Canvas layout</h3><label class="property-field"><span>Object width <b data-spacing-value="widthPercent">'+width+'%</b></span><input type="range" min="30" max="100" step="1" value="'+width+'" data-property="widthPercent"></label><p class="property-hint">Use MOVE to reposition this object. Pull the edge or corner handles to resize it directly on the canvas.</p></div>';
 fields+='<label class="property-field"><span>Top spacing <b data-spacing-value="paddingTop">'+(block.paddingTop??48)+'px</b></span><input type="range" min="0" max="160" step="4" value="'+(block.paddingTop??48)+'" data-property="paddingTop"></label><label class="property-field"><span>Bottom spacing <b data-spacing-value="paddingBottom">'+(block.paddingBottom??48)+'px</b></span><input type="range" min="0" max="160" step="4" value="'+(block.paddingBottom??48)+'" data-property="paddingBottom"></label>';
 container.innerHTML='<div class="property-group"><h3>Content</h3>'+fields+'</div><div class="property-group"><h3>Section</h3><div class="property-actions"><button class="button" data-action="up">Move up</button><button class="button" data-action="down">Move down</button><button class="button button-danger" data-action="delete">Delete</button></div><p class="property-hint">Drag a section on the canvas to change its order.</p></div>';
 container.querySelectorAll("[data-property]").forEach(input=>input.addEventListener("change",()=>onUpdate(input.dataset.property,input.value)));
 container.querySelectorAll("[data-property]").forEach(input=>input.addEventListener("input",()=>{const output=container.querySelector('[data-spacing-value="'+input.dataset.property+'"]');if(output)output.textContent=input.value+(input.dataset.property==="widthPercent"?"%":"px");}));
 container.querySelectorAll("[data-item-index]").forEach(input=>input.addEventListener("change",()=>onUpdate("items",input.value,Number(input.dataset.itemIndex),input.dataset.itemKey)));
 container.querySelector("[data-image-file]")?.addEventListener("change",event=>{const file=event.target.files?.[0];if(file)onUpdate("imageFile",file);});
 container.querySelector('[data-action="delete"]').addEventListener("click",onDelete);
 container.querySelector('[data-action="up"]').addEventListener("click",()=>onMove(-1));
 container.querySelector('[data-action="down"]').addEventListener("click",()=>onMove(1));
}
