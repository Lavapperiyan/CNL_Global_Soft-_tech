const fs = require('fs');
const readline = require('readline');

async function run() {
  const fileStream = fs.createReadStream('C:\\Users\\Lavapperiyan\\.gemini\\antigravity\\brain\\9bea6112-a6f9-4367-8352-e90d34aede8f\\.system_generated\\logs\\transcript.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  console.log('Scanning for file updates to index.html, about.html, services.html...');
  for await (const line of rl) {
    if (line.trim() === '') continue;
    try {
      const obj = JSON.parse(line);
      if (obj.tool_calls) {
        for (const tc of obj.tool_calls) {
          if (tc.name === 'write_to_file' || tc.name === 'replace_file_content' || tc.name === 'multi_replace_file_content') {
            const args = typeof tc.args === 'string' ? JSON.parse(tc.args) : tc.args;
            const target = args.TargetFile || args.Target;
            if (target && (target.includes('index.html') || target.includes('about.html') || target.includes('services.html'))) {
              console.log(`[Step ${obj.step_index}] ${tc.name} on ${target} (Length: ${JSON.stringify(args).length} bytes)`);
            }
          }
        }
      }
    } catch (e) {
      // Ignored
    }
  }
}

run();
