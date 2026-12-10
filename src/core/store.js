const STORAGE_KEY = "visual-website-studio-project-v1";
export function createInitialProject() {
  return {
    id: crypto.randomUUID(), name: "Untitled website", updatedAt: new Date().toISOString(),
    blocks: [
      { id: crypto.randomUUID(), type: "hero", title: "Build a website that moves your business forward.", body: "A clear, thoughtful introduction to your product or service. Tell visitors what makes you different.", button: "Get started", background: "#edf2ed", color: "#202b25" },
      { id: crypto.randomUUID(), type: "features", title: "Everything you need to get started", background: "#fafbf9", color: "#20211f", items: [{title:"Thoughtful design",body:"A clear experience that helps people focus."},{title:"Simple workflow",body:"Keep the important things easy to find."},{title:"Built to grow",body:"A flexible foundation for what comes next."}] },
      { id: crypto.randomUUID(), type: "footer", title: "Your Company", body: "© 2026 Your Company. All rights reserved.", background: "#202b25", color: "#ffffff" }
    ]
  };
}
export function saveProject(project) {
  project.updatedAt = new Date().toISOString();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(project)); return true; }
  catch (error) { console.error("Project save failed:", error); return false; }
}
export function loadProject() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (!value) return null;
    const parsed = JSON.parse(value);
    if (!parsed || !Array.isArray(parsed.blocks)) return null;
    return parsed;
  } catch (error) { console.error("Project load failed:", error); return null; }
}
