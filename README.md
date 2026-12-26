# AI-Powered QA Automation

A learning-focused, open-source QA automation starter combining **Playwright with TypeScript** for browser testing and **Python with Pytest** for API checks.

The goal is to demonstrate maintainable test automation practices, reliable CI, and responsible AI-assisted test design. AI-generated test ideas must always be reviewed by a tester before use.

## What's included

- Playwright UI tests with a Page Object Model.
- Python/Pytest API test examples.
- GitHub Actions workflows for both test suites.
- Environment-based configuration and example environment files.
- Contribution guidelines and a beginner-friendly roadmap.

## Quick start

### Browser tests

Requirements: Node.js 20+.

```bash
npm install
npx playwright install --with-deps chromium
npm test
```

The demo uses the public-internet practice site [The Internet](https://the-internet.herokuapp.com). Set `BASE_URL` to use another compatible test target.

### Python API tests

Requirements: Python 3.10+.

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
pytest
```

On Windows, activate the environment with `.venv\\Scripts\\activate`.

## Project structure

```text
.
├── .github/workflows/       # CI pipelines
├── python_api_tests/        # Pytest API examples
├── tests/ui/                # Playwright UI tests
├── pages/                   # Page Object Model
├── playwright.config.ts
├── package.json
└── requirements.txt
```

## Roadmap

- [x] Playwright + TypeScript starter
- [x] Python + Pytest API starter
- [x] CI workflows
- [ ] Add API schema validation
- [ ] Add test data factories and fixtures
- [ ] Add accessibility checks
- [ ] Add an optional, provider-agnostic AI test-case suggestion interface
- [ ] Publish example reports and testing documentation

## Responsible use

Do not commit credentials, personal data, production URLs, or proprietary test data. Use environment variables and synthetic data. Never send confidential application data to an AI service.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Issues and pull requests are welcome.

## License

MIT. See [LICENSE](LICENSE).
