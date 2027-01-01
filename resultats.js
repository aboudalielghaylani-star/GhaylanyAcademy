// File d'envoi des résultats vers le compte de l'élève (gardée hors ligne)
(()=>{
const K='ghaylani-envoi',S=v=>{try{return localStorage.getItem(v)}catch{}};
const lis=()=>{try{return JSON.parse(S(K)||'[]')}catch{return[]}},mets=l=>{try{l.length?localStorage.setItem(K,JSON.stringify(l.slice(-60))):localStorage.removeItem(K)}catch{}};
const charge=()=>window.supabase?Promise.resolve():new Promise((ok,ko)=>{const x=document.createElement('script');x.src='supabase.js?v=25';x.onload=ok;x.onerror=()=>{x.remove();ko()};document.head.append(x)});
let sb,cours;
async function vide(client){
  if(!lis().length||!S('ghaylani-eleve'))return;
  if(client)sb=client;
  if(!sb){if(typeof SB_URL==='undefined'||!SB_URL)return;await charge();sb=supabase.createClient(SB_URL,SB_CLE)}
  const{data:{session}}=await sb.auth.getSession();if(!session)return;
  for(const r of lis()){
    const{error}=await sb.rpc('noter',{p_epreuve:r.e,p_sujet:r.s,p_note:r.n,p_themes:r.t||{}});
    // Refus de la base : on garde la ligne et on passe à la suivante
    if(error){if(error.code)continue;throw error}
    mets(lis().filter(x=>x.i!==r.i));
  }
}
window.ENVOI={vide:c=>cours??=vide(c).catch(x=>console.warn(x.message||x)).finally(()=>cours=null),efface:()=>mets([])};
window.NOTER=(e,s,n,t)=>{if(S('ghaylani-prof')||!S('ghaylani-eleve'))return;mets([...lis().filter(x=>x.e!==e||x.s!==String(s)),{i:Date.now()+Math.random(),e,s:String(s),n,t}]);setTimeout(()=>ENVOI.vide(),300)};
if(document.getElementById('v-bac')){setTimeout(()=>ENVOI.vide(),4000);addEventListener('online',()=>ENVOI.vide())}
})();
