import ast

with open('old_mock.js', 'r', encoding='utf-8') as f:
    content = f.read().strip()

# If the file starts and ends with double quotes, it might be a JSON-encoded string
if content.startswith('"') and content.endswith('"'):
    try:
        content = ast.literal_eval(content)
    except Exception:
        # Fallback manual unescaping
        content = content[1:-1].replace('\\n', '\n').replace('\\"', '"')

with open('src/data/mock.js', 'w', encoding='utf-8') as out:
    out.write(content)
print('Restored mock.js, length:', len(content))
