# BSPMR Web: Claude Code instructions

@AGENTS.md

The full design system, dependency policy, scope and conventions are in `AGENTS.md` (imported above). Read it first and follow it exactly.

## Claude-specific notes
- Reply to the user in **Bangla (not Banglish)**. Keep code, identifiers and commit messages in English.
- Work **only on the page the user asked for**. Never copy, port or restyle other pages on your own initiative.
- Before restyling a page, read its old version in `../bspmr-nuxt` and keep the logic identical; change only the template/styles.
- Verify UI changes in a real browser (headless Chrome screenshot at 1440px and 390px) and check the console for hydration warnings, instead of claiming it works.
- Do not stop dev servers you did not start (the user usually runs one on port 3000/3001/3002).
- Check `app/assets/css/main.css` (`@theme`) before inventing colors or fonts. Use `brand-*` and `ink-*` tokens.
- When a design rule changes, update `AGENTS.md`, `CLAUDE.md` and `.github/copilot-instructions.md` together.
