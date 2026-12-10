import {createInitialProject,loadProject,saveProject} from "./core/store.js";
import {createHistory} from "./core/history.js";
import {renderCanvas} from "./core/renderer.js";
import {buildExport,downloadFile} from "./core/exporter.js";
import {createBlock} from "./data/blocks.js";
import {renderComponentList,renderProperties} from "./ui/components.js";
const $=selector=>document.querySelector(selector);
const canvas=$("#site-canvas"),componentList=$("#component-list"),propertiesPanel=$("#properties-panel"),projectNameInput=$("#project-name"),saveStatus=$("#save-status");
let project=loadProject()||createInitialProject(),selectedId=null,previewMode=false;
const history=createHistory(project,state=>{project=state;persist();render();});
function persist(){const saved=saveProject(project);saveStatus.textContent=saved?"Saved locally":"Save failed";return saved;}
function toast(message){const node=document.createElement("div");node.className="toast";node.textContent=message;$("#toast-region").append(node);setTimeout(()=>node.remove(),2600);}
function render(){
  projectNameInput.value=project.name;canvas.innerHTML=renderCanvas(project,selectedId);
  canvas.querySelectorAll("[data-block-id]").forEach(section=>section.addEventListener("click",event=>{if(previewMode)return;event.preventDefault();selectedId=section.dataset.blockId;render();}));
  renderProperties(propertiesPanel,project.blocks.find(block=>block.id===selectedId),updateProperty,deleteSelected,moveSelected);
  $("#undo-button").disabled=!history.canUndo();$("#redo-button").disabled=!history.canRedo();
}
function commit(mutator){const next=structuredClone(project);mutator(next);history.commit(next);}
function addBlock(type){const block=createBlock(type);commit(next=>next.blocks.push(block));selectedId=block.id;render();toast(type+" section added");}
function updateProperty(key,value,itemIndex,itemKey){commit(next=>{const block=next.blocks.find(item=>item.id===selectedId);if(!block)return;if(key==="items")block.items[itemIndex][itemKey]=value;else block[key]=value;});}
function deleteSelected(){if(!selectedId)return;commit(next=>{next.blocks=next.blocks.filter(block=>block.id!==selectedId);});selectedId=null;render();toast("Section deleted");}
function moveSelected(direction){const index=project.blocks.findIndex(block=>block.id===selectedId),target=index+direction;if(index<0||target<0||target>=project.blocks.length)return;commit(next=>{const [item]=next.blocks.splice(index,1);next.blocks.splice(target,0,item);});}
renderComponentList(componentList,addBlock);render();
$("#component-search").addEventListener("input",event=>renderComponentList(componentList,addBlock,event.target.value));
projectNameInput.addEventListener("change",()=>commit(next=>{next.name=projectNameInput.value.trim()||"Untitled website";}));
$("#save-button").addEventListener("click",()=>{persist();toast("Project saved in this browser");});
$("#undo-button").addEventListener("click",()=>history.undo());$("#redo-button").addEventListener("click",()=>history.redo());
document.querySelectorAll("[data-device]").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll("[data-device]").forEach(item=>{item.classList.toggle("active",item===button);item.setAttribute("aria-pressed",String(item===button));});canvas.classList.remove("device-desktop","device-tablet","device-mobile");canvas.classList.add("device-"+button.dataset.device);}));
$("#preview-button").addEventListener("click",()=>{previewMode=!previewMode;$("#preview-button").textContent=previewMode?"Exit preview":"Preview";canvas.classList.toggle("preview-mode",previewMode);selectedId=null;render();});
$("#export-button").addEventListener("click",()=>$("#export-dialog").showModal());
$("#download-export").addEventListener("click",event=>{event.preventDefault();const result=buildExport(project),name=$("#export-filename").value.trim()||"index.html",safe=name.toLowerCase().endsWith(".html")?name:name+".html";downloadFile(safe,result.html,"text/html");downloadFile("styles.css",result.css,"text/css");$("#export-dialog").close();toast("Website files downloaded");});
window.addEventListener("beforeunload",()=>saveProject(project));
