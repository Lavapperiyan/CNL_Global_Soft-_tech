const fs = require('fs');
const readline = require('readline');

async function run() {
  const fileStream = fs.createReadStream('C:\\Users\\Lavapperiyan\\.gemini\\antigravity\\brain\\9bea6112-a6f9-4367-8352-e90d34aede8f\\.system_generated\\logs\\transcript.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  const steps = [352, 354, 356, 366, 368];

  for await (const line of rl) {
    if (line.trim() === '') continue;
    try {
      const obj = JSON.parse(line);
      if (steps.includes(obj.step_index)) {
        console.log(`=== STEP ${obj.step_index} (${obj.type}) ===`);
        console.log(obj.content);
        console.log('--------------------------------------------------');
      }
    } catch (e) {
      // Ignored
    }
  }
}

run();
