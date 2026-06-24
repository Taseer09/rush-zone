import json, sys

with open('old_mock.js', 'r', encoding='utf-8') as f:
    raw = f.read()

# The file is a JSON string (double-quoted JS code)
# Try to json-decode it
try:
    decoded = json.loads(raw)
except Exception:
    # Might be escaped differently - try stripping outer quotes
    stripped = raw.strip()
    if stripped.startswith('"'):
        stripped = stripped[1:]
    if stripped.endswith('"'):
        stripped = stripped[:-1]
    decoded = stripped.encode('raw_unicode_escape').decode('unicode_escape')

with open('old_mock_decoded.js', 'w', encoding='utf-8') as f:
    f.write(decoded)

print("Done! Length:", len(decoded))
