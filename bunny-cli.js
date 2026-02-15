#!/usr/bin/env node

import { stdin, stdout } from 'process';
import readline from 'readline';

const rl = readline.createInterface({
  input: stdin,
  output: stdout
});

// Mock OpenTUI functionality for the Bunny CLI
class BunnyCLI {
  constructor() {
    this.projectStructure = {};
    this.tasks = [];
    this.codeFiles = {};
    this.isAutonomous = false;
  }

  // Display main menu
  displayMenu() {
    const menu = `
╔══════════════════════════════════════╗
║           BUNNY CLI - v1.0           ║
║     Autonomous Coding Assistant      ║
╠══════════════════════════════════════╣
║                                      ║
║  🐰 Welcome to Bunny CLI!            ║
║  An open-source, free coding         ║
║  assistant that helps you build      ║
║  software autonomously.              ║
║                                      ║
╠══════════════════════════════════════╣
║ Commands:                            ║
║                                      ║
║ • new <project-name> - Create new    ║
║                        project       ║
║ • add <file> - Add file to project   ║
║ • code <task> - Generate code for    ║
║                 task                ║
║ • review <file> - Review code       ║
║ • run - Execute project             ║
║ • list - Show all files/tasks       ║
║ • autonomous - Toggle autonomous    ║
║                mode                 ║
║ • help - Show this help message     ║
║ • quit - Exit application           ║
║                                      ║
╚══════════════════════════════════════╝

Enter command: `;
    
    return menu;
  }

  // Display status panel
  displayStatus() {
    const status = `
┌─ STATUS ─────────────────────────────┐
│ Projects: ${Object.keys(this.projectStructure).length} │
│ Files: ${Object.keys(this.codeFiles).length}      │
│ Tasks: ${this.tasks.length}         │
│ Autonomous Mode: ${this.isAutonomous ? 'ON' : 'OFF'} │
└──────────────────────────────────────┘`;
    
    return status;
  }

  // Generate code based on task
  generateCode(task) {
    // Mock code generation
    const codeMap = {
      'hello world': `console.log("Hello, World!");`,
      'calculator': `function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

module.exports = { add, subtract, multiply, divide };`,
      'http server': `const http = require('http');

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, World!');
});

const port = 3000;
server.listen(port, () => {
  console.log(\`Server running at http://localhost:\${port}/\`);
});`,
      'todo list': `class TodoList {
  constructor() {
    this.todos = [];
  }
  
  add(todo) {
    this.todos.push({ id: Date.now(), text: todo, completed: false });
  }
  
  remove(id) {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }
  
  toggle(id) {
    this.todos = this.todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
  }
  
  list() {
    return this.todos;
  }
}

module.exports = TodoList;`
    };

    // Try to match the task to known patterns
    for (const [pattern, code] of Object.entries(codeMap)) {
      if (task.toLowerCase().includes(pattern)) {
        return code;
      }
    }

    // If no pattern matched, generate generic code
    return `// Generated code for: ${task}
// This is an auto-generated function stub
function ${task.replace(/\W+/g, '_').toLowerCase()}() {
  console.log("Implementing: ${task}");
  // TODO: Implement this function
}

module.exports = ${task.replace(/\W+/g, '_').toLowerCase()};`;
  }

  // Review code for common issues
  reviewCode(code) {
    const issues = [];
    
    // Check for common issues
    if (!code.includes('// TODO:') && !code.includes('/* TODO')) {
      issues.push('No TODO comments found - consider adding reminders for incomplete sections');
    }
    
    if (code.includes('console.log') && !code.includes('debug')) {
      issues.push('Using console.log - consider using a proper logger in production');
    }
    
    if (!code.includes('error') && !code.includes('Error') && code.includes('throw')) {
      issues.push('Consider adding error handling for exceptions');
    }
    
    if (code.length < 50) {
      issues.push('Code seems too short - consider adding more functionality or documentation');
    }
    
    return issues.length > 0 ? issues : ['No issues detected'];
  }

  // Simulate running the project
  runProject() {
    if (Object.keys(this.codeFiles).length === 0) {
      return 'No files to run. Create some code first.';
    }
    
    return `🚀 Running project with ${Object.keys(this.codeFiles).length} file(s)...\n✅ Execution completed successfully!`;
  }

  // Handle autonomous mode
  async autonomousMode(task) {
    console.log(`🤖 Autonomous Mode Activated!`);
    console.log(`Working on task: "${task}"`);
    
    // Simulate autonomous work
    for (let i = 0; i < 3; i++) {
      await new Promise(resolve => setTimeout(resolve, 500));
      console.log(`⏳ Processing step ${i+1}/3...`);
    }
    
    // Generate code for the task
    const generatedCode = this.generateCode(task);
    const filename = `${task.replace(/\W+/g, '_').toLowerCase()}.js`;
    
    this.codeFiles[filename] = generatedCode;
    this.tasks.push({ task, filename, status: 'completed', timestamp: new Date() });
    
    console.log(`📝 Generated file: ${filename}`);
    console.log(`✅ Task "${task}" completed in autonomous mode!`);
    
    return generatedCode;
  }
}

// Main CLI application
async function main() {
  console.clear();
  
  const bunny = new BunnyCLI();
  
  console.log(bunny.displayMenu());
  console.log(bunny.displayStatus());

  for await (const line of rl) {
    const input = line.trim();
    const [command, ...args] = input.split(' ');
    
    switch (command.toLowerCase()) {
      case 'new':
        if (args.length === 0) {
          console.log('Usage: new <project-name>');
        } else {
          const projectName = args[0];
          bunny.projectStructure[projectName] = {
            created: new Date(),
            files: []
          };
          console.log(`📁 Project "${projectName}" created successfully!`);
        }
        break;
        
      case 'add':
        if (args.length === 0) {
          console.log('Usage: add <file>');
        } else {
          const filename = args[0];
          bunny.codeFiles[filename] = '// New file created';
          console.log(`📄 File "${filename}" added to project!`);
        }
        break;
        
      case 'code':
        if (args.length === 0) {
          console.log('Usage: code <task-description>');
        } else {
          const task = args.join(' ');
          
          if (bunny.isAutonomous) {
            await bunny.autonomousMode(task);
          } else {
            const generatedCode = bunny.generateCode(task);
            const filename = `${task.replace(/\W+/g, '_').toLowerCase()}.js`;
            
            bunny.codeFiles[filename] = generatedCode;
            bunny.tasks.push({ task, filename, status: 'completed', timestamp: new Date() });
            
            console.log(`📝 Generated code for: ${task}`);
            console.log(`📄 Saved as: ${filename}`);
            console.log('\nGenerated Code:');
            console.log('```javascript');
            console.log(generatedCode);
            console.log('```');
          }
        }
        break;
        
      case 'review':
        if (args.length === 0) {
          console.log('Usage: review <file>');
        } else {
          const filename = args[0];
          if (bunny.codeFiles[filename]) {
            const issues = bunny.reviewCode(bunny.codeFiles[filename]);
            console.log(`🔍 Review of "${filename}":`);
            issues.forEach(issue => console.log(`⚠️  ${issue}`));
          } else {
            console.log(`❌ File "${filename}" not found.`);
          }
        }
        break;
        
      case 'run':
        console.log(bunny.runProject());
        break;
        
      case 'list':
        console.log('📋 Current Project Status:');
        console.log(`Projects (${Object.keys(bunny.projectStructure).length}):`);
        for (const [name, details] of Object.entries(bunny.projectStructure)) {
          console.log(`  - ${name} (created: ${details.created.toLocaleDateString()})`);
        }
        
        console.log(`\nFiles (${Object.keys(bunny.codeFiles).length}):`);
        for (const filename of Object.keys(bunny.codeFiles)) {
          console.log(`  - ${filename}`);
        }
        
        console.log(`\nTasks (${bunny.tasks.length}):`);
        for (const task of bunny.tasks) {
          console.log(`  - ${task.task} [${task.status}]`);
        }
        break;
        
      case 'autonomous':
        bunny.isAutonomous = !bunny.isAutonomous;
        console.log(`🤖 Autonomous mode turned ${bunny.isAutonomous ? 'ON' : 'OFF'}`);
        break;
        
      case 'status':
        console.log(bunny.displayStatus());
        break;
        
      case 'help':
        console.log(bunny.displayMenu());
        break;
        
      case 'quit':
      case 'exit':
        console.log('🐰 Thanks for using Bunny CLI! Hop along soon!');
        process.exit(0);
        break;
        
      case '':
        // Empty command, just show prompt again
        break;
        
      default:
        console.log(`❓ Unknown command: ${command}. Type 'help' for available commands.`);
    }
    
    console.log('\n' + bunny.displayStatus());
    console.log('\nEnter command: ');
  }
}

// Run the application
main().catch(console.error);