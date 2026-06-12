const fs = require('fs');
const readline = require('readline');

async function run() {
  const fileStream = fs.createReadStream('C:\\Users\\Lavapperiyan\\.gemini\\antigravity\\brain\\9bea6112-a6f9-4367-8352-e90d34aede8f\\.system_generated\\logs\\transcript.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  for await (const line of rl) {
    if (line.trim() === '') continue;
    try {
      const obj = JSON.parse(line);
      if (obj.type === 'USER_INPUT') {
        console.log(`=== STEP ${obj.step_index} USER_INPUT ===`);
        console.log(obj.content);
        console.log('=========================================\n');
      }
    } catch (e) {
      // Ignored
    }
  }
}

run();
