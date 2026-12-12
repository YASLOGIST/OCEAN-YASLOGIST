import json
from pathlib import Path
p=Path("package.json")
d=json.loads(p.read_text())
assert d["devDependencies"]["vite"]=="^7.3.6"
d["devDependencies"]["vite"]="7.3.8"
p.write_text(json.dumps(d,indent=2)+"\n")
