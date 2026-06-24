import json

transcript_path = r"C:\Users\Taseer\.gemini\antigravity-ide\brain\f12252b7-5d8f-4a26-a9b7-849eab024e56\.system_generated\logs\transcript.jsonl"

last_content = None

with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            step = json.loads(line)
            # Find view_file responses
            if step.get('source') == 'SYSTEM' and step.get('type') == 'TOOL_RESPONSE':
                if 'tool_calls' in step:
                    for tc in step['tool_calls']:
                        if tc['name'] == 'default_api:view_file':
                            output = tc.get('response', {}).get('output', '')
                            # check if it's mock.js
                            if 'mock.js' in output and 'export const player =' in output:
                                # This could be it! Let's extract the code.
                                lines = output.split('\n')
                                code_lines = []
                                collecting = False
                                for l in lines:
                                    if l.startswith('The following code has been modified'):
                                        collecting = True
                                        continue
                                    if l.startswith('The above content shows the entire, complete file contents') or l.startswith('The above content does NOT show the entire file contents'):
                                        collecting = False
                                        break
                                    if collecting:
                                        # remove "1: "
                                        if ':' in l:
                                            parts = l.split(':', 1)
                                            if parts[0].isdigit():
                                                code_lines.append(parts[1][1:] if parts[1].startswith(' ') else parts[1])
                                
                                if len(code_lines) > 50:
                                    last_content = '\n'.join(code_lines)
                                    
        except Exception as e:
            continue

if last_content:
    with open('src/data/mock.js', 'w', encoding='utf-8') as f:
        f.write(last_content)
    print("Found and restored original mock.js! Length:", len(last_content))
else:
    print("Could not find a full view_file of mock.js")
