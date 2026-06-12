const fs = require('fs');
const readline = require('readline');

async function run() {
  const fileStream = fs.createReadStream('C:\\Users\\Lavapperiyan\\.gemini\\antigravity\\brain\\9bea6112-a6f9-4367-8352-e90d34aede8f\\.system_generated\\logs\\transcript.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  console.log('Scanning for hero-shapes or other early index.html edits in entire transcript...');
  for await (const line of rl) {
    if (line.trim() === '') continue;
    try {
      const obj = JSON.parse(line);
      const str = JSON.stringify(obj);
      if (str.includes('hero-shapes') || (str.includes('index.html') && obj.step_index < 104)) {
        console.log(`[Step ${obj.step_index}] Type: ${obj.type}`);
        if (obj.tool_calls) {
          for (const tc of obj.tool_calls) {
            console.log(`  Tool call: ${tc.name} with args length ${JSON.stringify(tc.args).length}`);
          }
        }
      }
    } catch (e) {
      // Ignored
    }
  }
}

run();
