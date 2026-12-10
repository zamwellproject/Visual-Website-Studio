import {createInitialProject,loadWorkspace,saveWorkspace,createPage} from "./core/store.js";
import {createHistory} from "./core/history.js";
import {renderCanvas} from "./core/renderer.js";
import {buildExport,downloadFile} from "./core/exporter.js";
import {createBlock} from "./data/blocks.js";
import {renderComponentList,renderProperties} from "./ui/components.js";
const $=selector=>document.querySelector(selector);
const canvas=$("#site-canvas"),componentList=$("#component-list"),propertiesPanel=$("#properties-panel"),projectNameInput=$("#project-name"),saveStatus=$("#save-status");
let workspace=loadWorkspace(),projects=workspace.projects,activeProjectId=workspace.activeProjectId;
let project=projects.find(item=>item.id===activeProjectId)||projects[0],selectedId=null,previewMode=false,draggedId=null,history,resizeSession=null;
const activePage=()=>project.pages.find(page=>page.id===project.activePageId)||project.pages[0];
const activeBlocks=()=>activePage().blocks;
function persist(){const saved=saveWorkspace(projects,activeProjectId);saveStatus.textContent=saved?"Saved locally":"Storage full — export a backup";return saved;}
function replaceProject(next){const index=projects.findIndex(item=>item.id===next.id);if(index>=0)projects[index]=next;else projects.push(next);}
function toast(message){const node=document.createElement("div");node.className="toast";node.textContent=message;$("#toast-region").append(node);setTimeout(()=>node.remove(),2600);}
function escapeHTML(value=""){return String(value).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function renderProjectControls(){
  const select=$("#project-select");select.innerHTML=projects.map(item=>'<option value="'+item.id+'" '+(item.id===project.id?"selected":"")+'>'+escapeHTML(item.name)+'</option>').join("");
  const pageList=$("#page-list");pageList.innerHTML=project.pages.map(page=>'<button class="page-tab '+(page.id===project.activePageId?"active":"")+'" data-page-id="'+page.id+'" title="'+escapeHTML(page.name)+'">'+escapeHTML(page.name)+'</button>').join("");
  pageList.querySelectorAll("[data-page-id]").forEach(button=>button.addEventListener("click",()=>switchPage(button.dataset.pageId)));
  $("#delete-page-button").disabled=project.pages.length<=1;
}
function render(){
  projectNameInput.value=project.name;renderProjectControls();const page=activePage();$("#active-page-label").textContent=page.name;$("#export-filename").value=page.slug+".html";
  canvas.innerHTML=renderCanvas({...project,blocks:page.blocks},selectedId);
  canvas.querySelectorAll("[data-block-id]").forEach(section=>{
    section.addEventListener("click",event=>{if(previewMode)return;event.preventDefault();selectedId=section.dataset.blockId;render();});
    section.addEventListener("dragstart",event=>{if(previewMode){event.preventDefault();return;}draggedId=section.dataset.blockId;section.classList.add("is-dragging");event.dataTransfer.effectAllowed="move";event.dataTransfer.setData("text/plain",draggedId);});
    section.addEventListener("dragover",event=>{if(!previewMode&&draggedId){event.preventDefault();event.dataTransfer.dropEffect="move";}});
    section.addEventListener("drop",event=>{event.preventDefault();const targetId=section.dataset.blockId;if(draggedId&&targetId&&draggedId!==targetId)reorderBlocks(draggedId,targetId);});
    section.addEventListener("dragend",()=>{draggedId=null;section.classList.remove("is-dragging");});
  });
  canvas.querySelectorAll("[data-resize],[data-move]").forEach(handle=>handle.addEventListener("pointerdown",event=>{
    event.preventDefault();event.stopPropagation();
    const object=handle.closest(".site-section")?.querySelector(".canvas-object");if(!object)return;
    const parent=object.parentElement.getBoundingClientRect(),rect=object.getBoundingClientRect();
    resizeSession={id:object.dataset.objectId,kind:handle.dataset.move!==undefined?"move":"resize",mode:handle.dataset.resize,startX:event.clientX,startY:event.clientY,parentWidth:parent.width,startWidth:rect.width,startHeight:rect.height,startMinHeight:Number.parseFloat(object.style.minHeight)||0,startOffsetX:Number(object.dataset.offsetX||0),startOffsetY:Number(object.dataset.offsetY||0),object};
    handle.setPointerCapture?.(event.pointerId);
    document.body.classList.add("is-resizing");
  }));
  renderProperties(propertiesPanel,activeBlocks().find(block=>block.id===selectedId),updateProperty,deleteSelected,moveSelected);
  $("#undo-button").disabled=!history.canUndo();$("#redo-button").disabled=!history.canRedo();
}
function commit(mutator){const next=structuredClone(project);mutator(next);history.commit(next);}
function attachProject(next){project=next;activeProjectId=next.id;selectedId=null;document.addEventListener("pointermove",event=>{
 if(!resizeSession)return;
 const dx=event.clientX-resizeSession.startX,dy=event.clientY-resizeSession.startY;
 if(resizeSession.kind==="move"){
  resizeSession.object.style.transform="translate("+(resizeSession.startOffsetX+dx)+"px, "+(resizeSession.startOffsetY+dy)+"px)";
  return;
 }
 const width=Math.max(30,Math.min(100,(resizeSession.startWidth+dx)/resizeSession.parentWidth*100));
 const height=Math.max(0,resizeSession.startHeight+dy);
 if(resizeSession.mode==="x"||resizeSession.mode==="both")resizeSession.object.style.width=width+"%";
 if(resizeSession.mode==="y"||resizeSession.mode==="both")resizeSession.object.style.minHeight=height+"px";
});
document.addEventListener("pointerup",()=>{
 if(!resizeSession)return;
 const session=resizeSession;resizeSession=null;document.body.classList.remove("is-resizing");
 const width=Number.parseFloat(session.object.style.width)||session.startWidth/session.parentWidth*100;
 const height=session.mode==="x"?session.startMinHeight:(Number.parseFloat(session.object.style.minHeight)||session.startMinHeight);
 const transform=session.object.style.transform.match(/translate\\((-?[0-9.]+)px,\\s*(-?[0-9.]+)px\\)/);
 const offsetX=transform?Number(transform[1]):session.startOffsetX,offsetY=transform?Number(transform[2]):session.startOffsetY;
 commit(next=>{const block=next.pages.find(page=>page.id===next.activePageId).blocks.find(item=>item.id===session.id);if(block){if(session.kind==="move"){block.offsetX=Math.round(offsetX);block.offsetY=Math.round(offsetY);}else{if(session.mode!=="y")block.widthPercent=Math.round(width*10)/10;if(session.mode!=="x")block.minHeight=Math.round(height);}}});
});
history=createHistory(project,state=>{project=state;replaceProject(state);persist();render();});persist();render();}
function switchPage(id){if(!project.pages.some(page=>page.id===id))return;const next=structuredClone(project);next.activePageId=id;selectedId=null;history.commit(next);}
function addPage(){const name=prompt("Nama halaman baru:","New page");if(!name||!name.trim())return;const page=createPage(name.trim()),next=structuredClone(project);let base=page.slug,slug=base,n=2;while(next.pages.some(item=>item.slug===slug))slug=base+"-"+n++;page.slug=slug;next.pages.push(page);next.activePageId=page.id;selectedId=null;history.commit(next);toast("Page created");}
function renamePage(){const page=activePage(),name=prompt("Nama halaman:",page.name);if(!name||!name.trim())return;const next=structuredClone(project),target=next.pages.find(item=>item.id===page.id);target.name=name.trim();const base=name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page";let slug=base,n=2;while(next.pages.some(item=>item.id!==target.id&&item.slug===slug))slug=base+"-"+n++;target.slug=slug;history.commit(next);}
function duplicatePage(){const source=activePage(),copy=structuredClone(source);copy.id=crypto.randomUUID();copy.name=source.name+" copy";let base=source.slug+"-copy",slug=base,n=2;while(project.pages.some(item=>item.slug===slug))slug=base+"-"+n++;copy.slug=slug;const next=structuredClone(project);next.pages.push(copy);next.activePageId=copy.id;selectedId=null;history.commit(next);toast("Page duplicated");}
function deletePage(){if(project.pages.length<=1){toast("A project must have at least one page");return;}const page=activePage();if(!confirm('Delete page "'+page.name+'"?'))return;const next=structuredClone(project);next.pages=next.pages.filter(item=>item.id!==page.id);next.activePageId=next.pages[0].id;selectedId=null;history.commit(next);}
function addBlock(type){const block=createBlock(type);commit(next=>next.pages.find(page=>page.id===next.activePageId).blocks.push(block));selectedId=block.id;render();toast(type+" section added");}
function updateProperty(key,value,itemIndex,itemKey){
  if(key==="imageFile"){if(!value.type.startsWith("image/")||value.size>1.2*1024*1024){toast("Choose an image under 1.2 MB");return;}const reader=new FileReader();reader.onload=()=>{const dataUrl=String(reader.result||"");if(!dataUrl.startsWith("data:image/")){toast("Image could not be read");return;}commit(next=>{const block=next.pages.find(page=>page.id===next.activePageId).blocks.find(item=>item.id===selectedId);if(block){block.imageUrl=dataUrl;block.imageAlt=block.imageAlt||value.name.replace(/\.[^.]+$/,"");}});};reader.onerror=()=>toast("Image upload failed");reader.readAsDataURL(value);return;}
  commit(next=>{const block=next.pages.find(page=>page.id===next.activePageId).blocks.find(item=>item.id===selectedId);if(!block)return;if(key==="items")block.items[itemIndex][itemKey]=value;else if(["paddingTop","paddingBottom","widthPercent"].includes(key))block[key]=Number(value);else block[key]=value;});
}
function deleteSelected(){if(!selectedId)return;commit(next=>{const page=next.pages.find(item=>item.id===next.activePageId);page.blocks=page.blocks.filter(block=>block.id!==selectedId);});selectedId=null;render();toast("Section deleted");}
function moveSelected(direction){const blocks=activeBlocks(),index=blocks.findIndex(block=>block.id===selectedId),target=index+direction;if(index<0||target<0||target>=blocks.length)return;commit(next=>{const list=next.pages.find(page=>page.id===next.activePageId).blocks;const item=list.splice(index,1)[0];list.splice(target,0,item);});}
function reorderBlocks(sourceId,targetId){const blocks=activeBlocks(),from=blocks.findIndex(block=>block.id===sourceId),to=blocks.findIndex(block=>block.id===targetId);if(from<0||to<0||from===to)return;commit(next=>{const list=next.pages.find(page=>page.id===next.activePageId).blocks;const item=list.splice(from,1)[0];list.splice(to,0,item);});selectedId=sourceId;render();}
history=createHistory(project,state=>{project=state;replaceProject(state);persist();render();});
persist();
renderComponentList(componentList,addBlock);render();
$("#component-search").addEventListener("input",event=>renderComponentList(componentList,addBlock,event.target.value));
projectNameInput.addEventListener("change",()=>commit(next=>{next.name=projectNameInput.value.trim()||"Untitled website";}));
$("#project-select").addEventListener("change",event=>{const target=projects.find(item=>item.id===event.target.value);if(target)attachProject(target);});
$("#new-project-button").addEventListener("click",()=>{const name=prompt("Nama project baru:","Untitled website");if(!name||!name.trim())return;const next=createInitialProject();next.name=name.trim();attachProject(next);toast("Project created");});
$("#duplicate-project-button").addEventListener("click",()=>{const copy=structuredClone(project);copy.id=crypto.randomUUID();copy.name=project.name+" copy";copy.pages=copy.pages.map(page=>({...page,id:crypto.randomUUID(),blocks:page.blocks.map(block=>({...block,id:crypto.randomUUID()}))}));copy.activePageId=copy.pages[0].id;attachProject(copy);toast("Project duplicated");});
$("#delete-project-button").addEventListener("click",()=>{if(projects.length<=1){toast("Keep at least one project");return;}if(!confirm('Delete project "'+project.name+'"?'))return;projects=projects.filter(item=>item.id!==project.id);attachProject(projects[0]);});
$("#add-page-button").addEventListener("click",addPage);$("#rename-page-button").addEventListener("click",renamePage);$("#duplicate-page-button").addEventListener("click",duplicatePage);$("#delete-page-button").addEventListener("click",deletePage);
$("#save-button").addEventListener("click",()=>{persist();toast("Project saved in this browser");});
$("#undo-button").addEventListener("click",()=>history.undo());$("#redo-button").addEventListener("click",()=>history.redo());
document.addEventListener("keydown",event=>{const target=event.target,typing=target instanceof HTMLElement&&(["INPUT","TEXTAREA","SELECT"].includes(target.tagName)||target.isContentEditable);if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="z"&&!typing){event.preventDefault();if(event.shiftKey)history.redo();else history.undo();}if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="y"&&!typing){event.preventDefault();history.redo();}});
document.querySelectorAll("[data-device]").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll("[data-device]").forEach(item=>{item.classList.toggle("active",item===button);item.setAttribute("aria-pressed",String(item===button));});canvas.classList.remove("device-desktop","device-tablet","device-mobile");canvas.classList.add("device-"+button.dataset.device);}));
$("#preview-button").addEventListener("click",()=>{previewMode=!previewMode;$("#preview-button").textContent=previewMode?"Exit preview":"Preview";canvas.classList.toggle("preview-mode",previewMode);selectedId=null;render();});
$("#export-button").addEventListener("click",()=>$("#export-dialog").showModal());
$("#download-export").addEventListener("click",event=>{event.preventDefault();const page=activePage(),result=buildExport({...project,name:project.name+" — "+page.name,blocks:page.blocks}),name=$("#export-filename").value.trim()||page.slug+".html",safe=name.toLowerCase().endsWith(".html")?name:name+".html";downloadFile(safe,result.html,"text/html");downloadFile("styles.css",result.css,"text/css");$("#export-dialog").close();toast("Current page exported");});
window.addEventListener("beforeunload",()=>saveWorkspace(projects,activeProjectId));
