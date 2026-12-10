export const blockCatalog = [
  {type:"hero",label:"Hero",symbol:"H",description:"Headline and call to action"},
  {type:"text",label:"Text",symbol:"T",description:"Heading and paragraph"},
  {type:"features",label:"Features",symbol:"F",description:"Feature cards"},
  {type:"image",label:"Image",symbol:"I",description:"Image placeholder"},
  {type:"footer",label:"Footer",symbol:"B",description:"Website footer"}
];
export function createBlock(type) {
  const defaults = {
    hero:{title:"Build a website that moves your business forward.",body:"A clear, thoughtful introduction to your product or service. Tell visitors what makes you different.",button:"Get started",background:"#edf2ed",color:"#202b25"},
    text:{title:"A better way to work",body:"Use this section to explain your approach, share your story, or introduce an important idea.",background:"#ffffff",color:"#20211f"},
    features:{title:"Everything you need to get started",background:"#fafbf9",color:"#20211f",items:[{title:"Thoughtful design",body:"A clear experience that helps people focus."},{title:"Simple workflow",body:"Keep the important things easy to find."},{title:"Built to grow",body:"A flexible foundation for what comes next."}]},
    image:{title:"Your visual story",background:"#ffffff",color:"#20211f"},
    footer:{title:"Your Company",body:"© 2026 Your Company. All rights reserved.",background:"#202b25",color:"#ffffff"}
  };
  if (!defaults[type]) throw new Error("Unknown block type: "+type);
  return {id:crypto.randomUUID(),type,...structuredClone(defaults[type])};
}
