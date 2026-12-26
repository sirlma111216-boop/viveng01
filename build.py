import sys,hashlib,zipfile,shutil
from pathlib import Path
z=Path(sys.argv[1]).resolve()
base=Path(__file__).parent
out=base/'dist'
buf=z.read_bytes()
assert hashlib.sha256(buf).hexdigest()=='c56a287def124d8bb5156fa70e26d68d6dd967502f255cfb24c905aa851b9427'
out.mkdir(exist_ok=True)
for name in ['index.html','style.css','guide.js','_worker.js','Guil-English.pdf','cafe-jazz.mp3']:
 shutil.copyfile(base/name,out/name)
shutil.copytree(base/'shots',out/'shots',dirs_exist_ok=True)
for i in range(3): (out/f'pack{i}.bin').write_bytes(buf[i*18000000:(i+1)*18000000])
with zipfile.ZipFile(z) as src:
 for name in src.namelist():
  if name=='bank.json' or name.startswith('media/'):src.extract(name,out/'data')

