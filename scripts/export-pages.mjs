import {cp,mkdir,rm,writeFile} from "node:fs/promises";
import {dirname,join} from "node:path";
import {fileURLToPath} from "node:url";

const root=dirname(dirname(fileURLToPath(import.meta.url)));
const out=join(root,"pages-dist");
const base="/_dev_Oracle_SeniorPrincipalAppliedScientist";
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
await cp(join(root,"dist","client"),out,{recursive:true});
await cp(join(root,"public"),out,{recursive:true});
const workerUrl=new URL("../dist/server/index.js",import.meta.url);workerUrl.searchParams.set("export",Date.now().toString());
const {default:worker}=await import(workerUrl.href);
const response=await worker.fetch(new Request("http://localhost/",{headers:{accept:"text/html"}}),{ASSETS:{fetch:async()=>new Response("Not found",{status:404})}},{waitUntil(){},passThroughOnException(){}});
if(!response.ok)throw new Error(`Render failed: ${response.status}`);
let html=await response.text();
html=html.replaceAll('href="/_vinext/','href="'+base+'/_vinext/').replaceAll('src="/_vinext/','src="'+base+'/_vinext/').replaceAll('href="/assets/','href="'+base+'/assets/').replaceAll('src="/assets/','src="'+base+'/assets/').replaceAll('href="favicon.svg"','href="'+base+'/favicon.svg"').replaceAll('href="og.png"','href="'+base+'/og.png"').replaceAll('src="og.png"','src="'+base+'/og.png"').replaceAll('href="Dev-Kumar-Resume.docx"','href="'+base+'/Dev-Kumar-Resume.docx"');
await writeFile(join(out,"index.html"),html);
await writeFile(join(out,".nojekyll"),"");
