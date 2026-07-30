import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
for (const file of ['index.html','styles.css','app.js']) await cp(file,`dist/${file}`);
await writeFile('dist/.nojekyll','');
console.log('Build complete: dist/');
