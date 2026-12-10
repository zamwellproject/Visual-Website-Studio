const STORAGE_KEY = "visual-website-studio-project-v1";
const WORKSPACE_KEY = "visual-website-studio-workspace-v1";
const uid = () => crypto.randomUUID();
function createHomePage(blocks) { return { id: uid(), name: "Home", slug: "index", blocks: structuredClone(blocks) }; }
export function createInitialProject() {
  const blocks = [
    { id: uid(), type: "hero", title: "Build a website that moves your business forward.", body: "A clear, thoughtful introduction to your product or service. Tell visitors what makes you different.", button: "Get started", buttonUrl: "#", background: "#edf2ed", color: "#202b25" },
    { id: uid(), type: "features", title: "Everything you need to get started", background: "#fafbf9", color: "#20211f", items: [{title:"Thoughtful design",body:"A clear experience that helps people focus."},{title:"Simple workflow",body:"Keep the important things easy to find."},{title:"Built to grow",body:"A flexible foundation for what comes next."}] },
    { id: uid(), type: "footer", title: "Your Company", body: "© 2026 Your Company. All rights reserved.", background: "#202b25", color: "#ffffff" }
  ];
  const page = createHomePage(blocks);
  return { id: uid(), name: "Untitled website", updatedAt: new Date().toISOString(), activePageId: page.id, pages: [page] };
}
function normalizeProject(project) {
  if (!project || typeof project !== "object") return null;
  if (!Array.isArray(project.pages) || !project.pages.length) {
    if (!Array.isArray(project.blocks)) return null;
    project.pages = [createHomePage(project.blocks)]; delete project.blocks;
  }
  project.pages = project.pages.map((page,index)=>({id:page.id||uid(),name:page.name||(index===0?"Home":"Page "+(index+1)),slug:page.slug||(index===0?"index":"page-"+(index+1)),blocks:Array.isArray(page.blocks)?page.blocks:[]}));
  if (!project.pages.some(page=>page.id===project.activePageId)) project.activePageId=project.pages[0].id;
  project.id ||= uid(); project.name ||= "Untitled website"; return project;
}
export function loadWorkspace() {
  try {
    const raw=localStorage.getItem(WORKSPACE_KEY);
    if(raw){const parsed=JSON.parse(raw),projects=Array.isArray(parsed.projects)?parsed.projects.map(normalizeProject).filter(Boolean):[];if(projects.length)return{projects,activeProjectId:projects.some(p=>p.id===parsed.activeProjectId)?parsed.activeProjectId:projects[0].id};}
    const legacy=localStorage.getItem(STORAGE_KEY);
    if(legacy){const migrated=normalizeProject(JSON.parse(legacy));if(migrated)return{projects:[migrated],activeProjectId:migrated.id};}
  } catch(error){console.error("Workspace load failed:",error);}
  const project=createInitialProject();return{projects:[project],activeProjectId:project.id};
}
export function saveWorkspace(projects,activeProjectId) {
  try{localStorage.setItem(WORKSPACE_KEY,JSON.stringify({projects,activeProjectId}));return true;}
  catch(error){console.error("Workspace save failed:",error);return false;}
}
export function createPage(name="New page") {
  const slug=name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"page";
  return{id:uid(),name,slug,blocks:[]};
}
