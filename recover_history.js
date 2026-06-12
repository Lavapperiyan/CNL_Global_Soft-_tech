const fs = require('fs');
const path = require('path');

const historyDir = path.join(process.env.APPDATA, 'Code', 'User', 'History');

function run() {
  console.log(`Scanning VS Code history at: ${historyDir}`);
  if (!fs.existsSync(historyDir)) {
    console.log('VS Code History directory does not exist!');
    return;
  }

  const subdirs = fs.readdirSync(historyDir);
  console.log(`Found ${subdirs.length} folders in history.`);

  const fileMap = {};

  for (const subdir of subdirs) {
    const jsonPath = path.join(historyDir, subdir, 'entries.json');
    if (fs.existsSync(jsonPath)) {
      try {
        const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
        const resource = data.resource;
        if (resource && resource.includes('CNL%20Global%20Soft%20Tech') || resource.includes('CNL Global Soft Tech')) {
          if (!fileMap[resource]) {
            fileMap[resource] = [];
          }
          if (data.entries) {
            for (const entry of data.entries) {
              fileMap[resource].push({
                file: path.join(historyDir, subdir, entry.id),
                timestamp: entry.timestamp,
                date: new Date(entry.timestamp).toISOString()
              });
            }
          }
        }
      } catch (e) {
        // Ignored
      }
    }
  }

  console.log('\n--- Match Results ---');
  for (const [resource, entries] of Object.entries(fileMap)) {
    console.log(`Resource: ${resource}`);
    // Sort entries by timestamp descending
    entries.sort((a, b) => b.timestamp - a.timestamp);
    for (const entry of entries.slice(0, 10)) {
      console.log(`  - File: ${entry.file} (${entry.date})`);
    }
  }
}

run();
