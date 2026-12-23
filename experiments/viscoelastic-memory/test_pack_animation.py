import unittest, tempfile, struct, json
from pathlib import Path
from pack_animation import pack

class PackTest(unittest.TestCase):
 def fixture(self,overlap=False,clock=False):
  a=[{"min":[0],"max":[8]},{"min":[0],"max":[7 if clock else 8]}]
  def clip(i,n):return {"name":str(i),"samplers":[{"input":i,"output":2,"interpolation":"LINEAR"}],"channels":[{"target":{"node":n,"path":"translation"},"sampler":0}]}
  d={"accessors":a,"animations":[clip(0,0),clip(1,0 if overlap else 1)]}
  blob=json.dumps(d).encode();blob+=b" "*(-len(blob)%4)
  tail=struct.pack("<II",4,0x004e4942)+b"ABCD"
  return struct.pack("<4sIIII",b"glTF",2,len(blob)+20+len(tail),len(blob),0x4e4f534a)+blob+tail
 def test_preserve_bin_and_remap(self):
  with tempfile.TemporaryDirectory() as tmp:
   a=Path(tmp)/"a.glb";b=Path(tmp)/"b.glb";a.write_bytes(self.fixture())
   r=pack(a,b);self.assertEqual(r["tracks"],2)
   out=b.read_bytes();n=struct.unpack_from("<I",out,12)[0];d=json.loads(out[20:20+n])
   self.assertEqual(len(d["animations"]),1)
   self.assertEqual(d["animations"][0]["channels"][1]["sampler"],1)
   self.assertEqual(out[-4:],b"ABCD")
 def test_reject(self):
  with tempfile.TemporaryDirectory() as tmp:
   a=Path(tmp)/"a.glb";b=Path(tmp)/"b.glb"
   for params in [(True,False),(False,True)]:
    a.write_bytes(self.fixture(*params))
    with self.assertRaises(ValueError):pack(a,b)
    self.assertFalse(b.exists())
if __name__=="__main__":unittest.main()
