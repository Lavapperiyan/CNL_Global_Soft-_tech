const fs = require('fs');
const readline = require('readline');

async function run() {
  const logPath = 'C:\\Users\\Lavapperiyan\\.gemini\\antigravity\\brain\\9bea6112-a6f9-4367-8352-e90d34aede8f\\.system_generated\\logs\\transcript.jsonl';
  const fileStream = fs.createReadStream(logPath);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  for await (const line of rl) {
    if (line.trim() === '') continue;
    try {
      const obj = JSON.parse(line);
      if (obj.step_index === 104) {
        if (obj.tool_calls) {
          for (const tc of obj.tool_calls) {
            let args = typeof tc.args === 'string' ? JSON.parse(tc.args) : tc.args;
            if (typeof args === 'string') {
              args = JSON.parse(args);
            }
            let cleanTarget = args.TargetContent;
            cleanTarget = cleanTarget.replace(/^\\?"|\\?"$/g, '');
            cleanTarget = cleanTarget
              .replace(/\\n/g, '\n')
              .replace(/\\"/g, '"')
              .replace(/\\t/g, '\t')
              .replace(/\\\\/g, '\\');
            console.log('Fully cleaned TargetContent starts with:', JSON.stringify(cleanTarget.substring(0, 100)));
            console.log('File content matches?', fs.readFileSync('c:\\Users\\Lavapperiyan\\Desktop\\CNL Global Soft Tech\\CNL web\\index.html', 'utf8').includes(cleanTarget));
          }
        }
      }
    } catch (e) {
      console.error(e);
    }
  }
}

run();
