const fs = require('fs');
const readline = require('readline');
const path = require('path');

async function run() {
  const logPath = 'C:\\Users\\Lavapperiyan\\.gemini\\antigravity\\brain\\9bea6112-a6f9-4367-8352-e90d34aede8f\\.system_generated\\logs\\transcript.jsonl';
  const fileStream = fs.createReadStream(logPath);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  const replacements = [];

  // Read all tool calls chronologically up to step 190 (the end of the premium redesign phase)
  for await (const line of rl) {
    if (line.trim() === '') continue;
    try {
      const obj = JSON.parse(line);
      // We only want the redesign phase (Steps 76 to 190)
      if (obj.step_index >= 76 && obj.step_index <= 190) {
        if (obj.tool_calls) {
          for (const tc of obj.tool_calls) {
            if (tc.name === 'replace_file_content') {
              const args = typeof tc.args === 'string' ? JSON.parse(tc.args) : tc.args;
              const targetFile = args.TargetFile || args.Target;
              if (targetFile) {
                replacements.push({
                  step: obj.step_index,
                  file: targetFile,
                  targetContent: args.TargetContent,
                  replacementContent: args.ReplacementContent
                });
              }
            }
          }
        }
      }
    } catch (e) {
      console.error('Error parsing line:', e.message);
    }
  }

  console.log(`Found ${replacements.length} replace operations to apply from Steps 76-190.`);

  // Apply replacements one by one
  for (const rep of replacements) {
    const cleanPath = rep.file.replace(/^"|"$/g, '');
    const resolvedPath = path.resolve(cleanPath);
    if (!fs.existsSync(resolvedPath)) {
      console.log(`[WARNING] File does not exist: ${resolvedPath}`);
      continue;
    }

    let content = fs.readFileSync(resolvedPath, 'utf8');
    
    // Normalise line endings to avoid CRLF / LF mismatch issues
    const normalizedContent = content.replace(/\r\n/g, '\n');
    const normalizedTarget = rep.targetContent.replace(/\r\n/g, '\n');
    const normalizedReplacement = rep.replacementContent.replace(/\r\n/g, '\n');

    if (normalizedContent.includes(normalizedTarget)) {
      const newContent = normalizedContent.replace(normalizedTarget, normalizedReplacement);
      // Write back with CRLF if original had CRLF, or keeping LF
      const finalContent = content.includes('\r\n') ? newContent.replace(/\n/g, '\r\n') : newContent;
      fs.writeFileSync(resolvedPath, finalContent, 'utf8');
      console.log(`[Step ${rep.step}] Successfully applied replacement to ${resolvedPath}`);
    } else {
      console.log(`[Step ${rep.step}] [ERROR] Target content not found in ${resolvedPath}!`);
      // Let's print snippet of target content to debug
      console.log(`Target snippet: ${normalizedTarget.substring(0, 100)}...`);
    }
  }

  console.log('Reconstruction complete!');
}

run();
