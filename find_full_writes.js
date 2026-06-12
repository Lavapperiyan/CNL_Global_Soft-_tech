const fs = require('fs');
const readline = require('readline');

async function run() {
  const fileStream = fs.createReadStream('C:\\Users\\Lavapperiyan\\.gemini\\antigravity\\brain\\9bea6112-a6f9-4367-8352-e90d34aede8f\\.system_generated\\logs\\transcript.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  console.log('Scanning for any full write_to_file operations or complete page writes...');
  for await (const line of rl) {
    if (line.trim() === '') continue;
    try {
      const obj = JSON.parse(line);
      if (obj.tool_calls) {
        for (const tc of obj.tool_calls) {
          if (tc.name === 'write_to_file') {
            const args = typeof tc.args === 'string' ? JSON.parse(tc.args) : tc.args;
            const target = args.TargetFile || args.Target;
            if (target && (target.includes('index.html') || target.includes('about.html') || target.includes('services.html') || target.includes('portfolio.html') || target.includes('blog.html') || target.includes('offers.html'))) {
              console.log(`[Step ${obj.step_index}] write_to_file on ${target} (Length: ${args.CodeContent ? args.CodeContent.length : 0} chars)`);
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
