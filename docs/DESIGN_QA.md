# Design QA Workflow

## Before Code

1. Capture a local screenshot if a project exists:
   `node ~/.openclaw/workspace/scripts/screenshot-url.mjs http://localhost:4321 {{PROJECT_NAME}}-baseline`
2. Capture a reference screenshot if a URL exists:
   `node ~/.openclaw/workspace/scripts/screenshot-url.mjs https://example.com reference-baseline`
3. Compare desktop and mobile.
4. Write a 10-point design gap analysis before major edits.
5. Do not start building until the plan is clear.

## After Code

1. Run `npm run build`.
2. Run `npx astro check` when Astro is present.
3. Capture fresh desktop/mobile screenshots.
4. Compare before/after and record remaining gaps.
5. If the page still feels templated or unfinished, keep iterating.

## Gap Analysis Prompts

- Is the hierarchy obvious above the fold?
- Does the layout feel tailored to the business?
- Are trust signals grouped and believable?
- Do images and logos look real and intentional?
- Does mobile preserve the same clarity?
