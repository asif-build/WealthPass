import json
import os
import re

with open('threeui-intro.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Save registered files to ui/
for item in data['files']:
    dest = os.path.join('ui', item['path'])
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with open(dest, 'w', encoding='utf-8', newline='') as f_out:
        f_out.write(item['code'])
    print('Wrote', dest, len(item['code']), 'bytes')

# Find all ./sources/*.html imported in NeuformIsolatedEffects.tsx
neuform_path = os.path.join('ui', 'src', 'shaders', 'neuform-isolated', 'NeuformIsolatedEffects.tsx')
with open(neuform_path, 'r', encoding='utf-8') as f_in:
    content = f_in.read()

sources = re.findall(r'from "\./sources/([^"]+\.html)\?raw"', content)
print('Found imported sources:', len(sources))
sources_dir = os.path.join('ui', 'src', 'shaders', 'neuform-isolated', 'sources')
for s in sources:
    s_path = os.path.join(sources_dir, s)
    if not os.path.exists(s_path):
        with open(s_path, 'w', encoding='utf-8', newline='') as sf:
            sf.write('<!DOCTYPE html><html><head></head><body></body></html>')
        print('Created stub source:', s)
