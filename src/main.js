import {createInitialProject,loadProject,saveProject} from "./core/store.js";
import {createHistory} from "./core/history.js";
import {renderCanvas} from "./core/renderer.js";
import {buildExport,downloadFile} from "./core/exporter.js";
import {createBlock} from "./data/blocks.js";
import {renderComponentList,renderProperties} from "./ui/components.js";
const $=selector=>document.querySelector(selector);
const canvas=$("#site-canvas"),componentList=$("#component-list"),propertiesPanel=$("#properties-panel"),projectNameInput=$("#project-name"),saveStatus=$("#save-status");
let project=loadProject()||createInitialProject(),selectedId=null,previewMode=false,draggedId=null;
const history=createHistory(project,state=>{project=state;persist();render();});
function persist(){const saved=saveProject(project);saveStatus.textContent=saved?"Saved locally":"Storage full — export a backup";return saved;}
function toast(message){const node=document.createElement("div");node.className="toast";node.textContent=message;$("#toast-region").append(node);setTimeout(()=>node.remove(),2600);}
function render(){
  projectNameInput.value=project.name;canvas.innerHTML=renderCanvas(project,selectedId);
  canvas.querySelectorAll("[data-block-id]").forEach(section=>{
    section.addEventListener("click",event=>{if(previewMode)return;event.preventDefault();selectedId=section.dataset.blockId;render();});
    section.addEventListener("dragstart",event=>{if(previewMode){event.preventDefault();return;}draggedId=section.dataset.blockId;section.classList.add("is-dragging");event.dataTransfer.effectAllowed="move";event.dataTransfer.setData("text/plain",draggedId);});
    section.addEventListener("dragover",event=>{if(!previewMode&&draggedId){event.preventDefault();event.dataTransfer.dropEffect="move";}});
    section.addEventListener("drop",event=>{event.preventDefault();const targetId=section.dataset.blockId;if(draggedId&&targetId&&draggedId!==targetId)reorderBlocks(draggedId,targetId);});
    section.addEventListener("dragend",()=>{draggedId=null;section.classList.remove("is-dragging");});
  });
  renderProperties(propertiesPanel,project.blocks.find(block=>block.id===selectedId),updateProperty,deleteSelected,moveSelected);
  $("#undo-button").disabled=!history.canUndo();$("#redo-button").disabled=!history.canRedo();
}
function commit(mutator){const next=structuredClone(project);mutator(next);history.commit(next);}
function addBlock(type){const block=createBlock(type);commit(next=>next.blocks.push(block));selectedId=block.id;render();toast(type+" section added");}
function updateProperty(key,value,itemIndex,itemKey){
  if(key==="imageFile"){
    if(!value.type.startsWith("image/")||value.size>1.2*1024*1024){toast("Choose an image under 1.2 MB");return;}
    const reader=new FileReader();
    reader.onload=()=>{const dataUrl=String(reader.result||"");if(!dataUrl.startsWith("data:image/")){toast("Image could not be read");return;}commit(next=>{const block=next.blocks.find(item=>item.id===selectedId);if(block){block.imageUrl=dataUrl;block.imageAlt=block.imageAlt||value.name.replace(/\.[^.]+$/,"");}});};
    reader.onerror=()=>toast("Image upload failed");reader.readAsDataURL(value);return;
  }
  commit(next=>{const block=next.blocks.find(item=>item.id===selectedId);if(!block)return;if(key==="items")block.items[itemIndex][itemKey]=value;else if(["paddingTop","paddingBottom"].includes(key))block[key]=Number(value);else block[key]=value;});
}
function deleteSelected(){if(!selectedId)return;commit(next=>{next.blocks=next.blocks.filter(block=>block.id!==selectedId);});selectedId=null;render();toast("Section deleted");}
function moveSelected(direction){const index=project.blocks.findIndex(block=>block.id===selectedId),target=index+direction;if(index<0||target<0||target>=project.blocks.length)return;commit(next=>{const [item]=next.blocks.splice(index,1);next.blocks.splice(target,0,item);});}
function reorderBlocks(sourceId,targetId){const from=project.blocks.findIndex(block=>block.id===sourceId),to=project.blocks.findIndex(block=>block.id===targetId);if(from<0||to<0||from===to)return;commit(next=>{const [item]=next.blocks.splice(from,1);next.blocks.splice(to,0,item);});selectedId=sourceId;render();}
renderComponentList(componentList,addBlock);render();
$("#component-search").addEventListener("input",event=>renderComponentList(componentList,addBlock,event.target.value));
projectNameInput.addEventListener("change",()=>commit(next=>{next.name=projectNameInput.value.trim()||"Untitled website";}));
$("#save-button").addEventListener("click",()=>{persist();toast("Project saved in this browser");});
$("#undo-button").addEventListener("click",()=>history.undo());$("#redo-button").addEventListener("click",()=>history.redo());
document.addEventListener("keydown",event=>{
  const target=event.target,typing=target instanceof HTMLElement&&(["INPUT","TEXTAREA","SELECT"].includes(target.tagName)||target.isContentEditable);
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="z"&&!typing){event.preventDefault();if(event.shiftKey)history.redo();else history.undo();}
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="y"&&!typing){event.preventDefault();history.redo();}
});
document.querySelectorAll("[data-device]").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll("[data-device]").forEach(item=>{item.classList.toggle("active",item===button);item.setAttribute("aria-pressed",String(item===button));});canvas.classList.remove("device-desktop","device-tablet","device-mobile");canvas.classList.add("device-"+button.dataset.device);}));
$("#preview-button").addEventListener("click",()=>{previewMode=!previewMode;$("#preview-button").textContent=previewMode?"Exit preview":"Preview";canvas.classList.toggle("preview-mode",previewMode);selectedId=null;render();});
$("#export-button").addEventListener("click",()=>$("#export-dialog").showModal());
$("#download-export").addEventListener("click",event=>{event.preventDefault();const result=buildExport(project),name=$("#export-filename").value.trim()||"index.html",safe=name.toLowerCase().endsWith(".html")?name:name+".html";downloadFile(safe,result.html,"text/html");downloadFile("styles.css",result.css,"text/css");$("#export-dialog").close();toast("Website files downloaded");});
window.addEventListener("beforeunload",()=>saveProject(project));
