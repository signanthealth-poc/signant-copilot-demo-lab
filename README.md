# Mastering GitHub Copilot Across the SDLC

## 🎯 Overview

This hands-on lab provides developers with practical experience using **GitHub Copilot** as an AI-powered assistant throughout the entire Software Development Life Cycle (SDLC). Through real-world exercises based on "The Daily Harvest" e-commerce application, you'll learn how GitHub Copilot can improve developer productivity, code quality, and security.

## 🍎 The Daily Harvest Project

**The Daily Harvest** is a TypeScript-based e-commerce platform built with React and Vite, designed to help orchards sell fresh fruit online. This project serves as the foundation for exploring GitHub Copilot's capabilities across different development scenarios.

### Key Features
- Product catalog with detailed fruit information
- Shopping cart functionality
- User authentication
- Admin dashboard for metrics
- Responsive design with modern UI

## 📚 Lab Structure

This repository contains a comprehensive 4-hour hands-on training divided into 7 progressive exercises:

### Lab 1: Getting Started (15 minutes)
- Lab environment setup and orientation
- Introduction to The Daily Harvest project
- GitHub Copilot installation and configuration

### Lab 2: Understanding the Project (30 minutes)
- Exploring codebases with GitHub Copilot Chat
- Using "Ask" mode to understand project structure
- Navigating dependencies and build processes
- Choosing the right AI model for different tasks

### Lab 3: Code Editing (30 minutes)
- Using GitHub Copilot for code completions
- Leveraging "Edit" mode for refactoring
- Writing tests with AI assistance
- Improving code quality and coverage

### Lab 4: Agent Mode (45 minutes)
- Delegating complex tasks to GitHub Copilot
- Multi-file changes and architectural decisions
- Implementing new features with AI assistance
- Code review and iteration workflows

### Lab 5: Agentic Coding (45 minutes)
- Using GitHub Copilot Coding Agent for autonomous development
- Creating and assigning GitHub issues to Copilot
- Monitoring AI-generated pull requests
- Reviewing and iterating on autonomous code changes

### Lab 6: Model Context Protocol (MCP) (30 minutes)
- Extending GitHub Copilot's capabilities with MCP servers
- Integrating external tools and data sources
- Custom integrations for enhanced functionality

### Lab 7: Customizing Copilot (45 minutes)
- Optimizing GitHub Copilot performance
- Using Custom Instructions for team standards
- Creating and using Prompt Files
- Best practices for AI-assisted development

## 🚀 Quick Start

### Prerequisites

- **Node.js** (version 18 or higher)
- **npm** or **yarn**
- **Visual Studio Code**
- **GitHub Copilot** subscription (or trial)
- **Git** for version control

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/signanthealth-poc/signant-copilot-demo-lab.git
   cd signant-copilot-demo-lab
   ```

2. Navigate to the eCommApp directory:
   ```bash
   cd eCommApp
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173`

## 📁 Repository Structure

```
signant-copilot-demo-lab/
├── eCommApp/                    # Main e-commerce application
│   ├── public/                  # Static assets and product data
│   │   └── products/           # Product JSON files and images
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── context/            # React context providers
│   │   ├── test/               # Test configuration and utilities
│   │   ├── types/              # TypeScript type definitions
│   │   └── utils/              # Helper functions
│   ├── index.html              # HTML template
│   ├── package.json            # Dependencies and scripts
│   ├── tsconfig.json           # TypeScript configuration
│   └── vite.config.ts          # Vite build configuration
│
├── Instructions/
│   └── Labs/                   # Step-by-step lab exercises
│       ├── Lab-1-Getting-Started.md
│       ├── Lab-2-Understanding-Project.md
│       ├── Lab-3-Code-Editing.md
│       ├── Lab-4-Agent-Mode.md
│       ├── Lab-5-Agentic-Coding.md
│       ├── Lab-6-MCP.md
│       └── Lab-7-Customizing-Copilot.md
│
├── AdditionalLearning/         # Supplementary materials
├── media/                      # Images and documentation assets
├── masterdoc.json             # Lab structure metadata
└── README.md                   # This file
```

## 🛠️ Available Scripts

From the `eCommApp` directory:

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks
- `npm test` - Run test suite

## 🎓 Learning Objectives

Through this hands-on lab, you will learn to:

✅ **Understand GitHub Copilot's role** across all phases of the SDLC  
✅ **Plan new features** and define success criteria with AI assistance  
✅ **Use AI-powered code completions** directly within your IDE  
✅ **Leverage GitHub Copilot Chat** in Ask, Edit, and Agent modes  
✅ **Delegate complex tasks** to the GitHub Copilot coding agent  
✅ **Review code at scale** using AI-powered code reviews  
✅ **Detect and fix security vulnerabilities** using GitHub Copilot Autofix  
✅ **Extend capabilities** with Model Context Protocol (MCP) servers  
✅ **Optimize performance** using Custom Instructions and Prompt Files

## 🔧 Technologies Used

- **React** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Context API** - State management
- **Vitest** - Testing framework
- **ESLint** - Code linting

## 📖 Getting Help

- Review the lab instructions in the `Instructions/Labs/` directory
- Consult the [GitHub Copilot Documentation](https://docs.github.com/copilot)
- Check the [Additional Learning](./AdditionalLearning/) materials
- Use GitHub Copilot Chat within VS Code for contextual help

## 🤝 Contributing

This is a training repository. For questions or issues with the lab content, please contact your lab administrator.

## 📄 License

This project is provided for educational purposes as part of the GitHub Copilot hands-on lab.

## 🌟 What You'll Build

Throughout these labs, you'll enhance The Daily Harvest application by:
- Adding comprehensive test coverage
- Implementing shopping cart functionality
- Building admin features
- Improving security and code quality
- Optimizing performance
- And much more with AI assistance!

---

**Ready to revolutionize your development workflow?** Start with [Lab 1: Getting Started](./Instructions/Labs/Lab-1-Getting-Started.md) and let GitHub Copilot be your pair programming partner! 🚀