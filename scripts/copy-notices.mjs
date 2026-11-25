import {mkdir,readdir,copyFile} from 'node:fs/promises';
await mkdir('dist/licenses',{recursive:true});
for(const file of await readdir('media'))
  if(/\.(md|txt)$/.test(file)) await copyFile(`media/${file}`,`dist/licenses/${file}`);
console.log('Asset sources and license notices included in the static build.');
