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
      const str = JSON.stringify(obj);
      if (str.includes('git checkout')) {
        console.log(`[Step ${obj.step_index}] Type: ${obj.type}`);
        console.log(`Command / Arg: ${obj.tool_calls ? JSON.stringify(obj.tool_calls) : 'none'}`);
        console.log(`Content: ${obj.content ? obj.content.substring(0, 300) : 'none'}`);
        console.log('--------------------------------------------------');
      }
    } catch (e) {
      // Ignored
    }
  }
}

run();
