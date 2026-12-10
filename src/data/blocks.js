export const blockCatalog=[
 {type:"hero",label:"Hero",symbol:"H",description:"Editorial headline and call to action"},
 {type:"text",label:"Text",symbol:"T",description:"Typography-led content section"},
 {type:"features",label:"Features",symbol:"F",description:"Numbered feature columns"},
 {type:"image",label:"Image",symbol:"I",description:"Image section with upload"},
 {type:"footer",label:"Footer",symbol:"B",description:"Minimal website footer"}
];
export function createBlock(type){
 const defaults={
  hero:{eyebrow:"A MORE CONSIDERED WAY OF LIVING",title:"Objects made to make everyday matter.",body:"A design-led collection for the rituals, rooms and moments that make a place your own.",button:"Explore the collection",buttonUrl:"#",background:"#eeeae1",color:"#252923",textAlign:"left",paddingTop:74,paddingBottom:74,artLabel:"COLLECTION 01",artWord:"NARA"},
  text:{eyebrow:"OUR APPROACH",title:"Good design begins with attention.",body:"We believe the things we live with should earn their place. Each object is shaped by purpose, material and a quiet respect for the everyday.",background:"#fbfaf7",color:"#252923",textAlign:"left",paddingTop:80,paddingBottom:80},
  features:{title:"Made with intention, from first sketch to final detail.",background:"#f4f1ea",color:"#252923",textAlign:"left",paddingTop:70,paddingBottom:76,items:[{title:"Material first",body:"Natural textures and honest materials chosen for how they age and feel."},{title:"Useful by nature",body:"Considered proportions that make everyday rituals feel effortless."},{title:"Lasting by design",body:"A restrained visual language made to sit comfortably for years."}]},
  image:{title:"A closer look at the collection",imageUrl:"",imageAlt:"",background:"#fbfaf7",color:"#252923",textAlign:"center",paddingTop:44,paddingBottom:44},
  footer:{title:"NARA STUDIO",body:"Independent objects for considered living. © 2026 Nara Studio.",background:"#252923",color:"#f4f1ea",textAlign:"left",paddingTop:38,paddingBottom:38}
 };
 if(!defaults[type])throw new Error("Unknown block type: "+type);
 return{id:crypto.randomUUID(),type,...structuredClone(defaults[type])};
}
