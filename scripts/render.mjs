import {chromium} from '@playwright/test';
import {preview} from 'vite';
import {mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
const output=resolve(process.argv[2]??'artifacts/ink-lab.png');
await mkdir(resolve(output,'..'),{recursive:true});
const server=await preview({preview:{host:'127.0.0.1',port:4173,strictPort:true}});
let browser;
try{
 browser=await chromium.launch({executablePath:process.env.MATTER_CHROMIUM_PATH,args:process.env.MATTER_SOFTWARE_WEBGL==='1'?['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']:[]});
 const page=await browser.newPage({viewport:{width:900,height:780}});
 await page.goto('http://127.0.0.1:4173');
 await page.getByRole('button',{name:'Pause'}).click();
 await page.getByRole('button',{name:'Reset'}).click();
 await page.waitForFunction(()=>document.querySelector('canvas')?.dataset.ticks==='0');
 for(let tick=1;tick<=24;tick++){
  await page.getByRole('button',{name:'Step',exact:true}).click();
  await page.waitForFunction(t=>document.querySelector('canvas')?.dataset.ticks===String(t),tick);
 }
 await page.screenshot({path:output});
 console.log(output);
}finally{
 await browser?.close();
 await new Promise((resolve,reject)=>server.httpServer.close(error=>error?reject(error):resolve()));
}
