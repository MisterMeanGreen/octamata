// Copies the clips that the player can ask for (projects/octamata/video/clips.ts) to public/clips/: the list, the
// preview sheet and each file that the list names. `pve site build` puts public/ into the site.
import {cpSync,readFileSync,rmSync} from 'node:fs';
const index='live/hd/index.json';
const clips=Object.values(JSON.parse(readFileSync('webm/clips/'+index,'utf8')));
rmSync('public/clips',{recursive:true,force:true});
for(const file of new Set([index,'live/hd/preview.webp',...clips.flatMap(c=>[c.file,c.native?.file,c.mobile?.file])]))
  if(file)cpSync('webm/clips/'+file,'public/clips/'+file);
