# SecurePass

A cybersecurity capstone: a browser-local password strength checker and random password generator.

## Run
Open `dist/index.html` in a modern browser, or serve the `dist` directory with a static HTTP server (e.g. `python3 -m http.server 8000 --directory dist` and visit http://localhost:8000). No installation, accounts, API keys or backend are needed.

## Features
- Real-time heuristic strength rating and six security checks.
- Practical feedback, sample passwords, visibility toggle and clear action.
- Adjustable 12–64 character generator with selectable character sets.
- Browser cryptographic random bytes, unbiased index sampling and randomized character order.
- Copy generated password or analyze it in the checker.
- Responsive interface and keyboard-accessible controls.

## Architecture
`dist/index.html`: interface; `dist/styles.css`: responsive appearance; `dist/security.js`: pure analysis and generator logic; `dist/app.js`: event handlers and display updates. All passwords stay in browser memory unless the user explicitly copies them. There is no server-side database.

## Tests
Run `node test.cjs` (modern Node.js). Uses built-in assertions and Web Crypto. Test samples are educational only; never use them as real credentials.

## Limitations
Strength labels are instructional heuristics, not proven entropy or breach detection. The checker cannot know whether a password has been reused or compromised. Use a password manager and multi-factor authentication.

## License
MIT.
