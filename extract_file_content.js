const fs = require('fs');
const readline = require('readline');

async function run() {
  const fileStream = fs.createReadStream('C:\\Users\\Lavapperiyan\\.gemini\\antigravity\\brain\\9bea6112-a6f9-4367-8352-e90d34aede8f\\.system_generated\\logs\\transcript.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  const stepsToPrint = [104, 108, 114, 202, 206, 210];

  for await (const line of rl) {
    if (line.trim() === '') continue;
    try {
      const obj = JSON.parse(line);
      if (stepsToPrint.includes(obj.step_index)) {
        console.log(`=== STEP ${obj.step_index} ===`);
        if (obj.tool_calls) {
          for (const tc of obj.tool_calls) {
            const args = typeof tc.args === 'string' ? JSON.parse(tc.args) : tc.args;
            console.log(`Tool: ${tc.name}`);
            console.log(`Target: ${args.TargetFile || args.Target}`);
            console.log(`Instruction: ${args.Instruction}`);
            console.log(`StartLine: ${args.StartLine}, EndLine: ${args.EndLine}`);
            console.log(`TargetContent snippet: ${args.TargetContent ? args.TargetContent.substring(0, 100) : 'none'}...`);
            console.log(`ReplacementContent snippet: ${args.ReplacementContent ? args.ReplacementContent.substring(0, 100) : 'none'}...`);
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
