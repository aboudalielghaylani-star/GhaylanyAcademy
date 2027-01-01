// Polices des certificats (El Messiri et IBM Plex Sans Arabic, licence OFL), chargées à la demande
window.POLICES=(()=>{let p;const AR='U+0600-06FF,U+FB50-FEFF',LA='U+0000-00FF,U+0152-0153,U+2013-2014,U+2019';
const F=[['Messiri','messiri-ar','400 700',AR],['Messiri','messiri-la','400 700',LA],...['500','700'].flatMap(w=>[['PlexAr','plex-ar-'+w,w,AR],['PlexAr','plex-la-'+w,w,LA]])];
return()=>p??=Promise.all(F.map(async([n,f,w,u])=>{const x=new FontFace(n,`url(${f}.woff2)`,{weight:w,unicodeRange:u});await x.load();document.fonts.add(x)})).catch(e=>{p=null;console.warn(e)})})();
