# Contributing

Thanks for helping improve this QA automation starter!

## Before opening a pull request

1. Open an issue for substantial changes so the approach can be discussed.
2. Keep examples deterministic and use synthetic test data.
3. Add or update tests when behavior changes.
4. Run the relevant checks locally:
   - UI: `npm ci && npx playwright install chromium && npm test`
   - Python: `pip install -r requirements.txt && pytest -v`
5. Describe what changed, why it changed, and how it was tested.

## Good first contributions

- Improve assertions and test diagnostics.
- Add fixtures or data-driven examples.
- Add API response schema validation.
- Improve accessibility coverage.
- Fix documentation or add setup instructions for Windows/macOS/Linux.

## Safety

Never commit secrets, tokens, personal information, production credentials, or proprietary test data. Do not add tests against systems unless you have permission to test them.