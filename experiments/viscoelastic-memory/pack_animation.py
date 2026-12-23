"""Join disjoint, co-timed glTF clips without changing binary accessor data."""
import json,struct,sys
from pathlib import Path

def pack(src,dst):
 b=Path(src).read_bytes()
 magic,ver,total=struct.unpack_from("<4sII",b)
 if (magic,ver,total)!=(b"glTF",2,len(b)): raise ValueError("invalid GLB")
 n,fmt=struct.unpack_from("<II",b,12)
 if fmt!=0x4e4f534a:raise ValueError("expected JSON first")
 doc=json.loads(b[20:20+n]);tail=b[20+n:]
 if not doc.get("animations"):raise ValueError("no tracks")
 result={"name":"Mechanical_memory","samplers":[],"channels":[]}; seen=set(); window=None
 for anim in doc["animations"]:
  if set(anim)-{"name","samplers","channels"}:raise ValueError("unexpected animation metadata")
  offset=len(result["samplers"])
  for s in anim["samplers"]:
   ac=doc["accessors"][s["input"]]
   limits=(ac["min"][0],ac["max"][0])
   if window is None:window=limits
   if limits!=window:raise ValueError("different clip clocks")
   result["samplers"].append(s)
  for c in anim["channels"]:
   t=c["target"];target=(t["node"],t["path"])
   if target in seen or set(t)!={"node","path"}:raise ValueError("overlap or unsupported channel")
   seen.add(target);result["channels"].append(dict(c,sampler=c["sampler"]+offset))
 doc["animations"]=[result];out=json.dumps(doc,separators=(",",":"),ensure_ascii=False).encode()
 out+=b" "*(-len(out)%4)
 Path(dst).write_bytes(struct.pack("<4sII",magic,ver,20+len(out)+len(tail))+struct.pack("<II",len(out),fmt)+out+tail)
 return dict(tracks=len(seen),clock=window,unchanged_binary=len(tail))
if __name__=="__main__":
 print(json.dumps(pack(sys.argv[1],sys.argv[2]),indent=2))
