const fs = require('fs');
const readline = require('readline');

async function run() {
  const fileStream = fs.createReadStream('C:\\Users\\Lavapperiyan\\.gemini\\antigravity\\brain\\9bea6112-a6f9-4367-8352-e90d34aede8f\\.system_generated\\logs\\transcript.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  const steps = [49, 53, 73];

  for await (const line of rl) {
    if (line.trim() === '') continue;
    try {
      const obj = JSON.parse(line);
      if (steps.includes(obj.step_index)) {
        if (obj.tool_calls) {
          for (const tc of obj.tool_calls) {
            const args = typeof tc.args === 'string' ? JSON.parse(tc.args) : tc.args;
            console.log(`=== STEP ${obj.step_index} ===`);
            console.log(`Tool: ${tc.name}`);
            console.log(`Target: ${args.TargetFile || args.Target}`);
            console.log(`Description: ${args.Description}`);
            console.log('--------------------------------------------------');
          }
        }
      }
    } catch (e) {
      // Ignored
    }
  }
}

run();
