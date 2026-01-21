import React from 'react'
import MacWindow from './MacWindow'
import Terminal from 'react-console-emulator'
import './cli.scss'

const Cli = ({windowName, setwindowState}) => {
  const commands = {
    help: {
      description: 'List all available commands',
      usage: 'help',
      fn: () => {
        return `
Available Commands:
  about        - Learn more about me
  skills       - Display my technical skills
  projects     - View my recent projects
  portfolio    - Portfolio overview
  tech-stack   - Technologies I use
  achievements - My achievements and awards
  blog         - My blog posts and articles
  contact      - Get my contact information
  clear        - Clear the terminal
  help         - List all available commands
        `.trim();
      },
    },
    about: {
      description: 'Learn more about me',
      usage: 'about',
      fn: () => `Full-stack developer | React & Node.js enthusiast\nPassionate about creating beautiful web apps\nLet's build something amazing together!`,
    },
    skills: {
      description: 'Display my technical skills',
      usage: 'skills',
      fn: () => `Frontend: React, Vue, HTML5, SCSS, CSS3\nBackend: Node.js, Express, MongoDB, PostgreSQL\nTools: Git, VS Code, Webpack, Vite, Docker\nOther: RESTful APIs, GraphQL, AWS`,
    },
    projects: {
      description: 'View my recent projects',
      usage: 'projects',
      fn: () => `1. MacOS Portfolio - Portfolio website\n2. Task Manager App - MERN application\n3. E-commerce Platform - Full-stack shopping app\n4. Chat Application - Real-time messaging\n5. Weather Dashboard - React weather app`,
    },
    portfolio: {
      description: 'Portfolio overview',
      usage: 'portfolio',
      fn: () => `📊 Portfolio Statistics:\nTotal Projects: 15+\nYears Experience: 3+\nClients Served: 10+\nStar Rating: ⭐⭐⭐⭐⭐\n\nFeatured Work: MacOS Themed Portfolio`,
    },
    'tech-stack': {
      description: 'Technologies I use',
      usage: 'tech-stack',
      fn: () => `💻 Current Tech Stack:\nFrontend: React, Redux, Tailwind CSS\nBackend: Node.js, Express, Firebase\nDatabase: MongoDB, PostgreSQL, Redis\nDevOps: Docker, GitHub Actions, AWS`,
    },
    achievements: {
      description: 'My achievements and awards',
      usage: 'achievements',
      fn: () => `🏆 Achievements:\n🥇 Best Developer Award 2023\n🥈 Top 10 Most Influential Developers\n🎖️  Open Source Contributor\n📜 Certified Full-Stack Developer`,
    },
    blog: {
      description: 'My blog posts and articles',
      usage: 'blog',
      fn: () => `📝 Latest Blog Posts:\n1. Building Scalable React Applications\n2. Node.js Best Practices 2024\n3. Docker for Beginners\n4. GraphQL vs REST APIs\n5. Web Performance Optimization`,
    },
    contact: {
      description: 'Get my contact information',
      usage: 'contact',
      fn: () => `Email: hello@example.com\nPhone: +1 (555) 123-4567\nLocation: San Francisco, CA\nWebsite: www.example.com`,
    },
    whoami: {
      description: 'Display current user information',
      usage: 'whoami',
      fn: () => 'kenilbhuva',
    },
    clear: {
      description: 'Clear the terminal',
      usage: 'clear',
      fn: () => {
        setTimeout(() => {
          document.querySelector('.cli-window .terminal').innerHTML = '';
        }, 0);
        return '';
      },
    },
  };

  const welcomeMessage = `
---------Welcome to kenilbhuva's Portfolio!----------

📋 Quick Command Guide:
  help       - Show all available commands
  `.trim();

  return (
    <MacWindow windowName={windowName} setwindowState={setwindowState}>
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage={welcomeMessage}
          promptLabel="@kenilbhuva:~$ "
          promptLabelStyle={{ color: '#00ff00' }}
          noDefaults={true}
        />
      </div>
    </MacWindow>
  )
}

export default Cli