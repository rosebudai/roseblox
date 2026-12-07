# Contributing to Roseblox

Thank you for your interest in contributing to Roseblox! We welcome contributions from the community and are grateful for any help you can provide.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue on GitHub with the following information:

- A clear and descriptive title
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Browser and OS information
- Code snippets or error messages if applicable

### Suggesting Features

We love hearing ideas for new features! Please create an issue with:

- A clear description of the feature
- Use cases and benefits
- Any implementation ideas you might have

### Development Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/roseblox.git
   cd roseblox
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Build the bundles:
   ```bash
   npm run build
   ```
5. Run the tests and try your change in an example:
   ```bash
   npm test
   python3 -m http.server 8001
   ```
   Then open `http://localhost:8001/examples/controls/`.

### Pull Request Process

1. Create a new branch for your feature/fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Make your changes following our code style
3. Test your changes thoroughly
4. Commit with clear, descriptive messages
5. Push to your fork and create a pull request
6. Describe your changes in the PR description
7. Link any related issues

### Code Style Guidelines

- Use ES6+ module syntax
- Follow the existing code structure and patterns
- Document public APIs with JSDoc comments

### Architecture Guidelines

The library supplies physics, collision, character controls, cameras, mouse capture and pause. Game rules, art and UI belong in the game.

### Testing

Add or update a test in `tests/` for each behavior change and run `npm test`. The README lists the browser checks.

## Questions?

Feel free to open an issue for any questions about contributing. We're here to help!

## License

By contributing to Roseblox, you agree that your contributions will be licensed under the MIT License.
