const fs = require('fs');
const readline = require('readline');

async function run() {
  const fileStream = fs.createReadStream('C:\\Users\\Lavapperiyan\\.gemini\\antigravity\\brain\\9bea6112-a6f9-4367-8352-e90d34aede8f\\.system_generated\\logs\\transcript.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  console.log('Scanning for early view_file outputs (Steps 0 to 76)...');
  for await (const line of rl) {
    if (line.trim() === '') continue;
    try {
      const obj = JSON.parse(line);
      if (obj.step_index <= 76 && (obj.type === 'VIEW_FILE' || obj.type === 'VIEW_IMAGE')) {
        console.log(`[Step ${obj.step_index}] Step Type ${obj.type} - Content length: ${obj.content ? obj.content.length : 0}`);
        // Let's print out the first 200 chars and last 200 chars of the content to see what it is
        if (obj.content) {
          console.log(`Snippet:\n${obj.content.substring(0, 150)}\n...\n${obj.content.substring(obj.content.length - 150)}`);
          console.log('==================================================');
        }
      }
    } catch (e) {
      // Ignored
    }
  }
}

run();
