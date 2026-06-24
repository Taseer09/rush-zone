import json

transcript_path = r"C:\Users\Taseer\.gemini\antigravity-ide\brain\f12252b7-5d8f-4a26-a9b7-849eab024e56\.system_generated\logs\transcript.jsonl"

mock_content = ""
corrupted = False

with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            step = json.loads(line)
        except:
            continue
            
        step_idx = step.get('step_index', 0)
        if step_idx > 1330:
            break
            
        if 'tool_calls' not in step:
            continue
            
        for tc in step['tool_calls']:
            args = tc.get('arguments', {})
            target = args.get('TargetFile', '')
            
            if 'mock.js' not in target:
                continue
                
            name = tc['name']
            
            if name == 'default_api:write_to_file':
                mock_content = args.get('CodeContent', '')
                
            elif name == 'default_api:replace_file_content':
                target_str = args.get('TargetContent', '')
                replacement_str = args.get('ReplacementContent', '')
                if target_str in mock_content:
                    mock_content = mock_content.replace(target_str, replacement_str, 1)
                    
            elif name == 'default_api:multi_replace_file_content':
                chunks = args.get('ReplacementChunks', [])
                for chunk in chunks:
                    target_str = chunk.get('TargetContent', '')
                    replacement_str = chunk.get('ReplacementContent', '')
                    if target_str in mock_content:
                        mock_content = mock_content.replace(target_str, replacement_str, 1)

with open('src/data/mock.js', 'w', encoding='utf-8') as out:
    out.write(mock_content)

print(f"Reconstructed mock.js! Final length: {len(mock_content)}")
