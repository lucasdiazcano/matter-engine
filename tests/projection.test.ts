import {expect,test} from 'vitest';
import {projectPigment} from '../apps/laboratory/projection';
test('projection is background for empty 3D grid, and preserves front-back order',()=>{
 const n=2,d=new Float32Array(4*n**3),out=new Uint8ClampedArray(4*n*n);
 projectPigment(d,n,out);expect(Array.from(out.slice(0,4))).toEqual([8,13,21,255]);
 d[4*(0+n*(1+n*0))]=1;d[4*(0+n*(1+n*1))+2]=1;
 projectPigment(d,n,out);const front=Array.from(out.slice(0,4));
 d.fill(0);d[4*(0+n*(1+n*1))]=1;d[4*(0+n*(1+n*0))+2]=1;
 projectPigment(d,n,out);expect(front[2]).toBeGreaterThan(out[2]!);expect(front[0]).toBeLessThan(out[0]!);
 expect(()=>projectPigment(d,n,new Uint8ClampedArray(1))).toThrow(RangeError);
});
