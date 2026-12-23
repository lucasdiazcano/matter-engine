// Local-only regression: fake marker files, no real secret values.
import {mkdtemp, writeFile, rm} from 'node:fs/promises';
import {resolve,relative,join} from 'node:path';
import {createServer} from 'vite';
import assert from 'node:assert/strict';

const root=process.cwd();
const dir=await mkdtemp(join(root,'security-probe-'));
let server;
try {
  const dummy='dummy-security-regression-marker-not-a-secret';
  const names=['.env.audit-fixture','private.key','credentials-test.json','secrets-test.json','.npmrc'];
  for(const name of [...names,'plain.txt'])await writeFile(join(dir,name),dummy);
  server=await createServer({configFile:resolve('vite.config.ts'),server:{port:0,strictPort:true},optimizeDeps:{noDiscovery:true,include:[]}});
  assert.equal(server.config.server.host,'127.0.0.1');
  assert.equal(server.config.server.cors,false);
  assert.equal(server.config.server.fs.strict,true);
  assert.equal(server.config.preview.host,'127.0.0.1');
  await server.listen(0);
  const addr=server.httpServer.address();
  assert.equal(addr.address,'127.0.0.1');
  const base='http://127.0.0.1:'+addr.port+'/'+relative(root,dir)+'/';
  const headers={Origin:'https://example.invalid'};
  const plain=await fetch(base+'plain.txt',{headers});
  assert.equal(plain.status,200);
  assert.ok((await plain.text()).includes(dummy));
  assert.equal(plain.headers.get('access-control-allow-origin'),null);
  for(const name of names){
    const resp=await fetch(base+encodeURIComponent(name),{headers});
    assert.equal(resp.status,403,name);
    assert.ok(!(await resp.text()).includes(dummy),name);
  }
  console.log('Security: loopback-only dev/preview, no CORS header, 5 sensitive paths blocked; ordinary local file accessible.');
} finally {
  if(server)await server.close();
  await rm(dir,{recursive:true,force:true});
}
