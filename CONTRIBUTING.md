# Contributing to NodeGraph.js

First off, thank you for considering contributing to NodeGraph.js! It's people like you that make open-source such a great community.

## 🚨 Current Project Status (Alpha)
Please note that NodeGraph.js is currently in **Alpha**. We are in the middle of migrating the legacy ES5 codebase to modern ES6 modules. Because of this, the visual editor (`/editor`) is not fully functional yet. 

Before submitting a large Pull Request, **please open an Issue** to discuss the changes. This prevents you from spending hours on a feature that might conflict with the ongoing modernization efforts.

## How to Report a Bug
If you find a bug, please open an Issue and include:
1.  **A clear title** and description of the problem.
2.  **Steps to reproduce** the bug.
3.  **Your environment** (OS, Browser, Node.js version).
4.  If possible, a **screenshot** or a snippet of the error from the console (F12).

## How to Submit a Pull Request (PR)
1.  Fork the repository and create your branch from `main`.
2.  If you've added code that should be tested, add tests.
3.  Ensure your code passes the linter (`npm run lint`).
4.  Ensure the build passes (`npm run build`).
5.  Write a clear commit message (we follow the [Conventional Commits](https://www.conventionalcommits.org/) specification).
6.  Open the Pull Request with a clear description of what you changed and why.

## Code Style
*   We use **Prettier** and **ESLint** to maintain code quality.
*   Please do not introduce new dependencies unless absolutely necessary (we want to keep NodeGraph.js lightweight).
*   For new nodes or core features, use modern JavaScript (ES6+) and TypeScript where possible.

## 💡 Suggesting Enhancements
We welcome new ideas! If you want to suggest a new feature, open an Issue with the tag `enhancement`. Explain how the feature would be useful and how it fits into the current architecture.

## 📄 License
By contributing, you agree that your contributions will be licensed under its MIT License.

Thank you for your help! 🚀
