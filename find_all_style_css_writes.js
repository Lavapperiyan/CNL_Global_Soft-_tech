const fs = require('fs');
const readline = require('readline');

async function run() {
  const fileStream = fs.createReadStream('C:\\Users\\Lavapperiyan\\.gemini\\antigravity\\brain\\9bea6112-a6f9-4367-8352-e90d34aede8f\\.system_generated\\logs\\transcript.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  console.log('Scanning for all replace or write operations to style.css in the entire history...');
  for await (const line of rl) {
    if (line.trim() === '') continue;
    try {
      const obj = JSON.parse(line);
      if (obj.tool_calls) {
        for (const tc of obj.tool_calls) {
          const args = typeof tc.args === 'string' ? JSON.parse(tc.args) : tc.args;
          const target = args.TargetFile || args.Target;
          if (target && target.includes('style.css')) {
            console.log(`[Step ${obj.step_index}] ${tc.name} on ${target} (Instruction: ${args.Instruction})`);
          }
        }
      }
    } catch (e) {
      // Ignored
    }
  }
}

run();
