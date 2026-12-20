# 07: Run the tests on GitHub on every push

**What to build:** A GitHub Actions workflow that runs `npm test` on every push to any branch, so a broken test shows up on GitHub straight away. It installs with `npm ci` on Node 24 and needs no secrets, because the tests mock the database. A README badge shows the latest result.

**Blocked by:** 06 (Explain what each box means)

**Status:** resolved

- [x] A plan is shown and approved before coding
- [x] `.github/workflows/test.yml` runs on every push, on any branch
- [x] It installs with `npm ci` and runs `npm test`
- [x] No secrets or keys are used or printed by the workflow
- [x] The README shows a tests badge linked to the workflow
- [x] A push to `ticket-7` shows a green run on GitHub
- [x] No new npm package
