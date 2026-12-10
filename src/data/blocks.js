export const blockCatalog = [
  {type:"hero",label:"Hero",symbol:"H",description:"Headline and call to action"},
  {type:"text",label:"Text",symbol:"T",description:"Heading and paragraph"},
  {type:"features",label:"Features",symbol:"F",description:"Feature cards"},
  {type:"image",label:"Image",symbol:"I",description:"Image section with upload"},
  {type:"footer",label:"Footer",symbol:"B",description:"Website footer"}
];
export function createBlock(type) {
  const defaults = {
    hero:{title:"Build a website that moves your business forward.",body:"A clear, thoughtful introduction to your product or service. Tell visitors what makes you different.",button:"Get started",buttonUrl:"#",background:"#edf2ed",color:"#202b25",textAlign:"left",paddingTop:88,paddingBottom:88},
    text:{title:"A better way to work",body:"Use this section to explain your approach, share your story, or introduce an important idea.",background:"#ffffff",color:"#20211f",textAlign:"left",paddingTop:48,paddingBottom:48},
    features:{title:"Everything you need to get started",background:"#fafbf9",color:"#20211f",textAlign:"left",paddingTop:56,paddingBottom:56,items:[{title:"Thoughtful design",body:"A clear experience that helps people focus."},{title:"Simple workflow",body:"Keep the important things easy to find."},{title:"Built to grow",body:"A flexible foundation for what comes next."}]},
    image:{title:"Your visual story",imageUrl:"",imageAlt:"",background:"#ffffff",color:"#20211f",textAlign:"center",paddingTop:40,paddingBottom:40},
    footer:{title:"Your Company",body:"© 2026 Your Company. All rights reserved.",background:"#202b25",color:"#ffffff",textAlign:"left",paddingTop:32,paddingBottom:32}
  };
  if (!defaults[type]) throw new Error("Unknown block type: "+type);
  return {id:crypto.randomUUID(),type,...structuredClone(defaults[type])};
}
