import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('public/fonts/licenses',{recursive:true});
for(const family of ['outfit','barlowcondensed']){const response=await fetch(`https://raw.githubusercontent.com/google/fonts/main/ofl/${family}/OFL.txt`);if(!response.ok)throw new Error(response.status);await writeFile(`public/fonts/licenses/${family}-OFL.txt`,await response.text())}
console.log('Licences des polices conservées.');
