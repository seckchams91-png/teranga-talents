import {readFile,writeFile} from 'node:fs/promises';
const pkg=JSON.parse(await readFile('package.json','utf8'));let out='# Third-party notices\n\nTeranga Talents Mobile includes the following open-source runtime packages. The original license text is reproduced below.\n\n';
for(const name of Object.keys(pkg.dependencies)){
 const root=`node_modules/${name}`;let found='';for(const file of ['LICENSE','LICENSE.md','LICENSE.txt','license','license.md']){try{found=await readFile(`${root}/${file}`,'utf8');break}catch{}}
 const info=JSON.parse(await readFile(`${root}/package.json`,'utf8'));out+=`## ${name} ${info.version}\n\nLicense: ${info.license||'see package'}\n\n`+(found?'```text\n'+found+'\n```\n\n':'License text remains in the npm package.\n\n');
}
out+='## Fonts\n\nOutfit and Barlow Condensed are distributed under the SIL Open Font License. Full licenses are in public/fonts/licenses/. The TT brand mark remains part of the Teranga Talents project.\n';await writeFile('THIRD-PARTY-NOTICES.md',out);
