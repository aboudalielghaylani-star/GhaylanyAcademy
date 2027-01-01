// Signature de l'académie, inscrite dans chaque page du PDF : bande sous la page et nom en filigrane
(g=>{
const MARQUE='ghaylani-signe',octets=async u=>{const r=await fetch(u);if(!r.ok)throw Error(u);return new Uint8Array(await r.arrayBuffer())};
let prets;
const outils=()=>prets??=(async()=>{
  if(!g.PDFLib)await new Promise((ok,ko)=>{const s=document.createElement('script');s.src='pdf-lib.js?v=31';s.onload=ok;s.onerror=ko;document.head.append(s)});
  const[pied,fond]=await Promise.all(['signature-pied.png?v=31','signature-fond.png?v=31'].map(octets));return{pied,fond}
})().catch(x=>{prets=null;throw x});
// Renvoie les octets signés, ou null si le fichier l'est déjà
g.signerPDF=async(src,img)=>{
  img??=await outils();
  const{PDFDocument,rgb,degrees}=g.PDFLib,d=await PDFDocument.load(src,{updateMetadata:false}),cles=d.getKeywords()||'';
  if(cles.includes(MARQUE))return null;
  const pied=await d.embedPng(img.pied),fond=await d.embedPng(img.fond);
  for(const p of d.getPages()){
    const c=p.getCropBox(),m=p.getMediaBox();
    let x0=Math.max(c.x,m.x),y0=Math.max(c.y,m.y),x1=Math.min(c.x+c.width,m.x+m.width),y1=Math.min(c.y+c.height,m.y+m.height);
    const r=((p.getRotation().angle%360)+360)%360,w=r%180?y1-y0:x1-x0,ht=r%180?x1-x0:y1-y0,h=24*w/595;
    if(r===90)x1+=h;else if(r===180)y1+=h;else if(r===270)x0-=h;else y0-=h;
    p.setMediaBox(x0,y0,x1-x0,y1-y0);p.setCropBox(x0,y0,x1-x0,y1-y0);
    // (u, v) : repère de la page telle qu'on la voit, origine en bas à gauche
    const a=r*Math.PI/180,C=Math.round(Math.cos(a)),S=Math.round(Math.sin(a)),ox=r===90||r===180?x1:x0,oy=r===180||r===270?y1:y0,P=(u,v)=>({x:ox+u*C-v*S,y:oy+u*S+v*C}),rotate=degrees(r);
    const an=Math.atan2(ht,w)*.92,L=Math.min(w*.98,Math.hypot(w,ht)*.72),l=L*fond.height/fond.width,ca=Math.cos(an),sa=Math.sin(an);
    p.drawImage(fond,{...P(w/2-L/2*ca+l/2*sa,h+ht/2-L/2*sa-l/2*ca),width:L,height:l,rotate:degrees(r+an*180/Math.PI),opacity:.075});
    p.drawRectangle({...P(0,0),width:w,height:h,rotate,color:rgb(.89,.945,.95)});
    p.drawRectangle({...P(0,h*.94),width:w,height:h*.06,rotate,color:rgb(.95,.55,.16)});
    const e=h*.6,q=e*pied.width/pied.height;p.drawImage(pied,{...P((w-q)/2,h*.17),width:q,height:e,rotate});
  }
  d.setKeywords([...(cles?[cles]:[]),MARQUE]);
  return d.save();
};
})(globalThis);
