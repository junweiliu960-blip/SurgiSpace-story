import {spawnSync} from 'node:child_process';
// Keep the existing hosting output path; the game needs only static files.
const result=spawnSync(process.execPath,['node_modules/vite/bin/vite.js','build','--outDir','dist/client'],{stdio:'inherit'});
if(result.status!==0)process.exit(result.status??1);
console.log('Static game built in dist/client. No progress API or database required.');
