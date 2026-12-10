#!/usr/bin/env python3
"""Wire the recorded voice clips into the app.

Run from the repo root after adding or changing files in voice/:
    python3 tools/build_voice.py

It reads voice/lines.json (clip id -> the exact words), keeps only the clips whose
voice/<id>.mp3 exists, and rewrites two marked blocks:
  - index.html  /*CLIPS-START*/ ... /*CLIPS-END*/   words -> clip id, used by the voice player
  - sw.js       /*VOICE-START*/ ... /*VOICE-END*/   the clip files to keep for offline play
A line with no clip is read by the phone's own voice, so the app works with any subset.
Bump VERSION in sw.js yourself when you ship a change.
"""
import json, os, re, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
lines = json.load(open(os.path.join(root, 'voice', 'lines.json')))['lines']
have = {i: t for i, t in lines.items() if os.path.exists(os.path.join(root, 'voice', i + '.mp3'))}
clips = {t: i for i, t in have.items()}

def swap(path, start, end, body):
    s = open(path).read()
    pat = re.compile(re.escape(start) + r'.*?' + re.escape(end), re.S)
    if len(pat.findall(s)) != 1:
        sys.exit(f'{path}: expected exactly one {start} ... {end} block')
    open(path, 'w').write(pat.sub(lambda m: start + body + end, s))

swap(os.path.join(root, 'index.html'), '/*CLIPS-START*/', '/*CLIPS-END*/',
     'var CLIPS=' + json.dumps(clips, ensure_ascii=False, separators=(',', ':')) + ';')
swap(os.path.join(root, 'sw.js'), '/*VOICE-START*/', '/*VOICE-END*/',
     'const VOICE = ' + json.dumps(sorted('voice/' + i + '.mp3' for i in have)) + ';')
print(f'{len(have)} of {len(lines)} lines have a clip')
missing = sorted(set(lines) - set(have))
if missing:
    print('no clip yet for:', ', '.join(missing))
