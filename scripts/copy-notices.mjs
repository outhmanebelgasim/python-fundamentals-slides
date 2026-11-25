import {mkdir,readdir,copyFile} from 'node:fs/promises';
await mkdir('dist/licenses',{recursive:true});
for(const file of await readdir('media'))
  if(/\.(md|txt)$/.test(file)) await copyFile(`media/${file}`,`dist/licenses/${file}`);
console.log('Sources et licences des médias incluses dans le site statique.');
