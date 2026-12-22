const sharp=require('sharp'),fs=require('fs');
// speech bubble with sound bars
const mark=(s)=>`<g transform="translate(54 54) scale(${s}) translate(-54 -54)"><path d="M30 32h48a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H52L36 86V72h-6a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8z" fill="#FFD83D"/><g stroke="#2440D6" stroke-width="5" stroke-linecap="round"><path d="M38 48v8M46 43v18M54 39v26M62 45v14M70 49v6"/></g></g>`;
const svg=(b)=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108">${b}</svg>`);
const res='android/app/src/main/res/';
const D={mdpi:1,hdpi:1.5,xhdpi:2,xxhdpi:3,xxxhdpi:4};
(async()=>{for(const[d,k]of Object.entries(D)){const dir=`${res}mipmap-${d}/`;
 await sharp(svg(mark(.82)),{density:600}).resize(108*k).png().toFile(dir+'ic_launcher_foreground.png');
 await sharp(svg(`<rect x="4" y="4" width="100" height="100" rx="22" fill="#2440D6"/>${mark(1.08)}`),{density:600}).resize(48*k).png().toFile(dir+'ic_launcher.png');
 await sharp(svg(`<circle cx="54" cy="54" r="51" fill="#2440D6"/>${mark(1)}`),{density:600}).resize(48*k).png().toFile(dir+'ic_launcher_round.png');}
})();
