import json
with open('old_mock.js', 'r', encoding='utf-8') as f:
    content = f.read().strip()

if not content.startswith('"'):
    content = '"' + content + '"'

try:
    real_code = json.loads(content)
except Exception as e:
    print('Failed to json parse:', e)
    real_code = content[1:-1].replace('\\n', '\n').replace('\\"', '"')

with open('src/data/mock.js', 'w', encoding='utf-8') as f:
    f.write(real_code)
print('Mock length is:', len(real_code.split('\n')))
