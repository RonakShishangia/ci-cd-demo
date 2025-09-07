# CI/CD Demo Project Guide 🚀

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/Docker-Required-blue.svg)](https://www.docker.com/)

Welcome to the CI/CD Demo Project! This guide will walk you through everything you need to know about setting up and using this project, even if you're new to software development.

## Table of Contents
- [🎯 What is This Project?](#what-is-this-project)
- [📋 Prerequisites](#prerequisites)
- [🏗️ Project Structure](#project-structure)
- [🚀 Step-by-Step Setup Guide](#step-by-step-setup-guide)
- [▶️ Running the Project](#running-the-project)
- [🔄 Understanding CI/CD](#understanding-ci-cd)
- [🔧 Troubleshooting](#troubleshooting)
- [📄 License](#license)

## What is This Project?

This is a demonstration project that shows how to set up Continuous Integration and Continuous Deployment (CI/CD). In simple terms, CI/CD helps automatically test and deploy software changes, making it safer and faster to update applications.

## Prerequisites 📋

Before you start, you'll need to install these tools on your computer. Don't worry - we'll guide you through each one! Look for the ✅ checkmarks as you complete each installation.

1. **Node.js** (Version 18 or higher)
   - Go to [Node.js website](https://nodejs.org/)
   - Download and install the "LTS" (Long Term Support) version
   - To verify installation, open terminal/command prompt and type:
     ```bash
     node --version
     ```

2. **Docker**
   - Download [Docker Desktop](https://www.docker.com/products/docker-desktop)
   - Install and follow the setup wizard
   - To verify installation:
     ```bash
     docker --version
     ```

3. **Git**
   - Download from [Git website](https://git-scm.com/downloads)
   - Install with default settings
   - To verify installation:
     ```bash
     git --version
     ```

## Project Structure 🏗️

Here's what each folder and file in the project does (📁 represents folders, 📄 represents files):

```
ci-cd-demo/
├─ api/                 # Contains the main application code
│  ├─ package.json      # Lists project dependencies and scripts
│  ├─ index.js          # The main server file
│  ├─ Dockerfile        # Instructions for creating a Docker container
│  ├─ src/              # Source code folder
│  └─ test/             # Test files folder
├─ .github/             # GitHub-specific settings
│  └─ workflows/        # Contains automation instructions
│     └─ ci-cd.yml      # Defines how to test and deploy
├─ .gitlab-ci.yml       # Similar to above, but for GitLab
├─ .gitignore           # Lists files/folders to ignore in Git
└─ README.md            # This guide you're reading
```

## Step-by-Step Setup Guide

### 1. Getting the Project on Your Computer

Open your terminal/command prompt and run these commands:

```bash
# Clone (download) the project
git clone [your-repository-url]

# Go into the project folder
cd ci-cd-demo

# Go into the api folder
cd api

# Install required software packages
npm install
```

### 2. Setting Up Your Development Environment

1. **VS Code** (Recommended Editor):
   - Download [Visual Studio Code](https://code.visualstudio.com/)
   - Open VS Code
   - Click 'File' → 'Open Folder' → Select the 'ci-cd-demo' folder

2. **Install Helpful VS Code Extensions**:
   - Click the Extensions icon (looks like four squares)
   - Search and install:
     - "Docker"
     - "Node.js Extension Pack"

## Running the Project

### Local Development

1. **Start the Development Server**
   ```bash
   # In the api folder:
   npm run dev
   ```
   - The server will start at http://localhost:3000
   - You can view it in your web browser
   - Any changes you make will automatically reload the server

2. **Run Tests**
   ```bash
   # In the api folder:
   npm test
   ```
   - This checks if everything is working correctly

### Using Docker

1. **Build the Docker Image**
   ```bash
   # In the main project folder:
   docker build -t ci-cd-demo-api ./api
   ```

2. **Run the Docker Container**
   ```bash
   docker run -p 3000:3000 ci-cd-demo-api
   ```
   - The application will be available at http://localhost:3000

## Understanding CI/CD 🔄

This project uses automated processes to test and deploy code. Here's what happens in our CI/CD pipeline:

### When You Push Code to GitHub:

1. **Automated Testing**
   - Your code is automatically tested
   - You can see results in the "Actions" tab on GitHub

2. **Automated Building**
   - If tests pass, a Docker image is created
   - This happens only when pushing to the 'main' branch

### When You Push Code to GitLab:

Similar process occurs in GitLab:
1. Code is tested automatically
2. Docker image is built if tests pass
3. Results appear in GitLab CI/CD pipeline section

### Required Secrets for CI/CD

Before running the pipelines, you need to set up these secrets in GitHub/GitLab:
- `DOCKERHUB_USERNAME` - Your Docker Hub username
- `DOCKERHUB_TOKEN` - Your Docker Hub access token
- `SSH_PRIVATE_KEY` - SSH key for deployment
- `DEPLOY_HOST` - Deployment server hostname
- `DEPLOY_USER` - Deployment server username

## Troubleshooting 🔧

### Common Issues and Solutions 🛠️

1. **"npm command not found"**
   - Solution: Reinstall Node.js and make sure to check the "Add to PATH" option

2. **"Docker command not found"**
   - Solution: Make sure Docker Desktop is running
   - Restart your computer if needed

3. **"Port 3000 already in use"**
   - Solution: Either:
     - Stop other applications using port 3000
     - Or change the port in index.js to another number (e.g., 3001)

4. **Tests Failing**
   - Solution:
     - Check the error message in the terminal
     - Make sure all dependencies are installed (`npm install`)
     - Ensure you're in the correct directory (api folder)

### Getting Help

If you encounter problems:
1. Check this troubleshooting guide
2. Look for error messages in your terminal
3. Search the error message on Google
4. Ask for help in your team's communication channel

## Making Changes to the Project

1. **Create a New Branch**
   ```bash
   git checkout -b my-new-feature
   ```

2. **Make Your Changes**
   - Edit files in VS Code
   - Test your changes locally

3. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "Describe your changes here"
   git push origin my-new-feature
   ```

4. **Create a Pull Request**
   - Go to GitHub/GitLab website
   - Click "New Pull Request"
   - Select your branch
   - Describe your changes
   - Submit the pull request

## Need More Help?

If you need additional assistance:
- Review the official documentation for [Node.js](https://nodejs.org/docs), [Docker](https://docs.docker.com/), or [Git](https://git-scm.com/doc)
- Ask a team member for help
- Check online communities like Stack Overflow

## License 📄

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2025 CI/CD Demo Project

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
