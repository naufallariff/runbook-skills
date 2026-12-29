## Problem and resulting behavior

Describe the trigger, intended user, bounded outcome, and affected lesson routes or skill paths.

## Evidence

List executed checks and observed results, failure cases, and unavailable checks. Link primary sources for changed mechanisms and explain redistribution rights for included third-party material.

## Dashboard changes

- [ ] Checked the desktop rail and mobile dock, both languages and themes, keyboard search and reduced motion.
- [ ] Checked typo correction, recent removal, preview, immediate Enter and focus return. Verified that a selected skill keeps its command and source after a language change.
- [ ] Verified five lessons, independent gallery filters, saved state and requirements counts in table and disclosure layouts with `node --test scripts/dashboard.test.mjs` and a browser.

## Repository checklist

- [ ] Skill follows `skills/<domain>/<slug>/` and the metadata/heading contract.
- [ ] Scope is distinct; references resolve and support files are needed.
- [ ] `node scripts/validate-skills.mjs` passes.
- [ ] Full diff manually checked for secrets, personal data, private URLs, and unsafe side effects.
- [ ] Attribution and required license notices retained; no unsupported compliance claims.
- [ ] No paid content, ZIP archives, packaging scripts, or distribution folders included.
