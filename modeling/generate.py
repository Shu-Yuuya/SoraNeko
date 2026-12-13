"""Regenerate the optional GLB assets in an isolated output directory."""
import subprocess
import sys
from pathlib import Path

here = Path(__file__).resolve().parent
dest = here.parent / 'dist' / 'models'
dest.mkdir(parents=True, exist_ok=True)
for stage in sorted(here.glob('0*.py')):
    subprocess.run([sys.executable, str(stage)], check=True, cwd=dest)
for source in sorted((here.parent / 'assets/models').glob('*.glb')):
    same = source.read_bytes() == (dest / source.name).read_bytes()
    print(source.name, 'identical' if same else 'different')
