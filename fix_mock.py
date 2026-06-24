import codecs

with open('old_mock.js', 'r', encoding='utf-8') as f:
    content = f.read().strip()

if content.startswith('"'):
    content = content[1:]
if content.endswith('"'):
    content = content[:-1]

decoded = codecs.decode(content, 'unicode_escape')

with open('src/data/mock.js', 'w', encoding='utf-8') as f:
    f.write(decoded)

print('Lines restored:', len(decoded.split('\n')))
