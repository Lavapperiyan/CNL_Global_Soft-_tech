const fs = require('fs');
const readline = require('readline');

async function run() {
  const fileStream = fs.createReadStream('C:\\Users\\Lavapperiyan\\.gemini\\antigravity\\brain\\9bea6112-a6f9-4367-8352-e90d34aede8f\\.system_generated\\logs\\transcript.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  console.log('Scanning for view_file operations in transcript...');
  for await (const line of rl) {
    if (line.trim() === '') continue;
    try {
      const obj = JSON.parse(line);
      // We look for VIEW_FILE step types or view_file tool calls
      if (obj.tool_calls) {
        for (const tc of obj.tool_calls) {
          if (tc.name === 'view_file') {
            const args = typeof tc.args === 'string' ? JSON.parse(tc.args) : tc.args;
            const absolutePath = args.AbsolutePath;
            if (absolutePath && (absolutePath.includes('index.html') || absolutePath.includes('about.html') || absolutePath.includes('services.html') || absolutePath.includes('style.css') || absolutePath.includes('service-detail.html') || absolutePath.includes('offers.html') || absolutePath.includes('contact.html') || absolutePath.includes('blog.html'))) {
              console.log(`[Step ${obj.step_index}] view_file on ${absolutePath} (StartLine: ${args.StartLine}, EndLine: ${args.EndLine})`);
            }
          }
        }
      }
      // Also check if the content of VIEW_FILE type step contains the file contents
      if (obj.type === 'VIEW_FILE' || obj.type === 'VIEW_IMAGE') {
        console.log(`[Step ${obj.step_index}] Step Type ${obj.type} content length: ${obj.content ? obj.content.length : 0}`);
      }
    } catch (e) {
      // Ignored
    }
  }
}

run();
