const STORAGE_KEY="visual-website-studio-project-v1";
const WORKSPACE_KEY="visual-website-studio-workspace-v1";
const uid=()=>crypto.randomUUID();
function createHomePage(blocks){return{id:uid(),name:"Home",slug:"index",blocks:structuredClone(blocks)};}
export function createInitialProject(){
 const blocks=[
  {id:uid(),type:"hero",eyebrow:"A MORE CONSIDERED WAY OF LIVING",title:"Objects made to make everyday matter.",body:"A design-led collection for the rituals, rooms and moments that make a place your own.",button:"Explore the collection",buttonUrl:"#",background:"#eeeae1",color:"#252923",textAlign:"left",paddingTop:74,paddingBottom:74,artLabel:"COLLECTION 01",artWord:"NARA"},
  {id:uid(),type:"text",eyebrow:"OUR APPROACH",title:"Good design begins with attention.",body:"We believe the things we live with should earn their place. Each object is shaped by purpose, material and a quiet respect for the everyday.",background:"#fbfaf7",color:"#252923",textAlign:"left",paddingTop:78,paddingBottom:78},
  {id:uid(),type:"features",title:"Made with intention, from first sketch to final detail.",background:"#f4f1ea",color:"#252923",textAlign:"left",paddingTop:68,paddingBottom:72,items:[{title:"Material first",body:"Natural textures and honest materials chosen for how they age and feel."},{title:"Useful by nature",body:"Considered proportions that make everyday rituals feel effortless."},{title:"Lasting by design",body:"A restrained visual language made to sit comfortably for years."}]},
  {id:uid(),type:"footer",title:"NARA STUDIO",body:"Independent objects for considered living. © 2026 Nara Studio.",background:"#252923",color:"#f4f1ea",textAlign:"left",paddingTop:38,paddingBottom:38}
 ];
 const page=createHomePage(blocks);return{id:uid(),name:"Nara Studio — Starter",updatedAt:new Date().toISOString(),activePageId:page.id,pages:[page]};
}
function normalizeProject(project){
 if(!project||typeof project!=="object")return null;
 if(!Array.isArray(project.pages)||!project.pages.length){if(!Array.isArray(project.blocks))return null;project.pages=[createHomePage(project.blocks)];delete project.blocks;}
 project.pages=project.pages.map((page,index)=>({id:page.id||uid(),name:page.name||(index===0?"Home":"Page "+(index+1)),slug:page.slug||(index===0?"index":"page-"+(index+1)),blocks:Array.isArray(page.blocks)?page.blocks.map(block=>({...block,widthPercent:block.widthPercent||100,minHeight:block.minHeight||0})):[]}));
 if(!project.pages.some(page=>page.id===project.activePageId))project.activePageId=project.pages[0].id;
 project.id||=uid();project.name||="Untitled website";return project;
}
export function loadWorkspace(){
 try{
  const raw=localStorage.getItem(WORKSPACE_KEY);
  if(raw){const parsed=JSON.parse(raw),projects=Array.isArray(parsed.projects)?parsed.projects.map(normalizeProject).filter(Boolean):[];if(projects.length)return{projects,activeProjectId:projects.some(p=>p.id===parsed.activeProjectId)?parsed.activeProjectId:projects[0].id};}
  const legacy=localStorage.getItem(STORAGE_KEY);
  if(legacy){const migrated=normalizeProject(JSON.parse(legacy));if(migrated)return{projects:[migrated],activeProjectId:migrated.id};}
 }catch(error){console.error("Workspace load failed:",error);}
 const project=createInitialProject();return{projects:[project],activeProjectId:project.id};
}
export function saveWorkspace(projects,activeProjectId){try{localStorage.setItem(WORKSPACE_KEY,JSON.stringify({projects,activeProjectId}));return true;}catch(error){console.error("Workspace save failed:",error);return false;}}
export function createPage(name="New page"){const slug=name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page";return{id:uid(),name,slug,blocks:[]};}
