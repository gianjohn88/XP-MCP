#!/usr/bin/env node
/**
 * Create a new agent from the template
 * 
 * Usage: node scripts/create-agent.js --name solscan --description "Solana blockchain explorer"
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

// Parse arguments
const args = process.argv.slice(2);
const nameIndex = args.indexOf('--name');
const descIndex = args.indexOf('--description');

if (nameIndex === -1 || !args[nameIndex + 1]) {
  console.error('Usage: node scripts/create-agent.js --name <agent-name> [--description "<description>"]');
  process.exit(1);
}

const agentName = args[nameIndex + 1].toLowerCase();
const agentNameUpper = agentName.toUpperCase();
const description = descIndex !== -1 ? args[descIndex + 1] : `${agentName} API`;

const templateDir = path.join(ROOT, 'templates', 'agent-template');
const targetDir = path.join(ROOT, 'agents', agentName);

// Check if agent already exists
if (fs.existsSync(targetDir)) {
  console.error(`Agent '${agentName}' already exists at ${targetDir}`);
  process.exit(1);
}

// Copy template recursively
function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules') continue; // Skip node_modules
      copyDir(srcPath, destPath);
    } else {
      let content = fs.readFileSync(srcPath, 'utf8');
      
      // Replace placeholders
      content = content.replace(/\{\{NAME\}\}/g, agentNameUpper);
      content = content.replace(/\{\{name\}\}/g, agentName);
      content = content.replace(/\{\{description\}\}/g, description);
      
      fs.writeFileSync(destPath, content);
    }
  }
}

console.log(`Creating agent '${agentName}'...`);
copyDir(templateDir, targetDir);

console.log(`
✅ Agent '${agentName}' created at ${targetDir}

Next steps:
1. Edit ${targetDir}/CLAUDE.md with API documentation
2. Implement tools in ${targetDir}/mcp-server/src/index.ts
3. Add working examples in ${targetDir}/examples/
4. Document errors in ${targetDir}/errors.md
5. Install dependencies: cd ${targetDir}/mcp-server && npm install
6. Add to Cursor MCP config

Happy coding! 🚀
`);
