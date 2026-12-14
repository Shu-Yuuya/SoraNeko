"""Build the offline game with the Python standard library."""
import argparse
import base64
import gzip
import hashlib
import os
from pathlib import Path
import re
import subprocess
import wave

ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'dist'
SRC = ROOT / 'src'


def embed(match):
    asset = ROOT / 'assets' / match.group(1)
    if asset.suffix == '.wav':
        with wave.open(str(asset), 'rb') as sound:
            if (sound.getnchannels(), sound.getsampwidth(), sound.getframerate()) != ((2, 2, 44100) if asset.stem.startswith('lick') else (1, 2, 24000)):
                raise ValueError(f'{asset}: unexpected PCM format')
            data = sound.readframes(sound.getnframes())
    else:
        data = asset.read_bytes()
    return base64.b64encode(data).decode('ascii')


def build_html():
    template = (SRC / 'index.html').read_text('utf-8')
    for name in ('style.css', 'game.js'):
        template = template.replace('{{' + name + '}}', (SRC / name).read_text('utf-8'))
    html = re.sub(r'\{\{asset:([A-Za-z0-9_./-]+)\}\}', embed, template).encode()
    (OUT / 'SoraLantern.html').write_bytes(html)
    print('HTML SHA-256:', hashlib.sha256(html).hexdigest())
    return html


def build_exe(html):
    framework = Path(os.environ['WINDIR']) / 'Microsoft.NET'
    compilers = [framework / name / 'v4.0.30319/csc.exe' for name in ('Framework64', 'Framework')]
    compiler = next((p for p in compilers if p.is_file()), None)
    if not compiler:
        raise SystemExit('C# compiler not found. Install .NET Framework 4.x.')
    (OUT / 'Sora.gz').write_bytes(gzip.compress(html, compresslevel=6, mtime=0))
    subprocess.run([str(compiler), '/nologo', '/platform:anycpu', '/target:winexe',
                    '/optimize+', '/win32icon:windows\\sora.ico', '/out:dist\\SoraLantern.exe',
                    '/r:System.Windows.Forms.dll', '/resource:dist\\Sora.gz,Sora.gz',
                    'windows\\Sora.cs'], cwd=ROOT, check=True)
    print('Built', OUT / 'SoraLantern.exe')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--exe', action='store_true', help='also build Windows launcher')
    args = parser.parse_args()
    OUT.mkdir(exist_ok=True)
    page = build_html()
    if args.exe:
        build_exe(page)
