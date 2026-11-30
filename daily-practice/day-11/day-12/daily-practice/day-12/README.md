# Day 12: CSS Typography

Tech Fellows daily practice project.

## Folder structure

```text
daily-practice/
└── day-12/
    ├── index.html
    ├── README.md
    └── css/
        └── style.css
```

## How to run
Open `index.html` in a browser. You can use VS Code Live Server.

## Task checklist
1. Three font stacks: sans-serif, serif and monospace, each with at least three font choices.
2. Google Fonts: Lora for headings and Poppins for body text. CSS variables are defined in `:root`.
3. `em`, `rem` and nested `em` sizes are demonstrated with expected computed values in comments.
4. h1-h4 type scale uses 2.5rem, 2rem, 1.5rem and 1.25rem. Paragraphs use 1rem, `line-height: 1.6` and `max-width: 65ch`. A separate paragraph demonstrates the bad `1.6px` line height.
5. Card includes uppercase title, letter spacing, 700 weight, centered alignment, text shadow, italic subtitle, indented paragraph and four font weights.
6. Three links demonstrate `:link`, `:visited`, `:hover`, `:focus` and `:active`. Incorrect order is kept commented for comparison; corrected LVHFA order is active.
7. Form controls use `font: inherit`; placeholders are styled.
8. All seven debug mistakes are fixed and listed in CSS comments.

## DevTools checks
- Task 2: Inspect `.google-body`, open Computed and check Rendered Fonts.
- Task 3: Inspect `.unit-em` (30px), `.unit-rem` (24px) and nested paragraph (45px), assuming root font size is 16px.
- Task 4: Compare normal paragraph line-height with the `1.6px` demonstration.

## Suggested meaningful Git commits
Make these commits at different stages, not all at once:
1. `Add Day 12 typography structure and font stacks`
2. `Add Google Fonts variables and type scale`
3. `Add text properties links and form typography`
4. `Fix typography debug challenge and document tasks`

## Submission
Push `daily-practice/day-12` to your GitHub repository. Submit the repository folder link and the accompanying PDF guide. If your instructor expects a PDF of the rendered page itself, open the page in your browser, press Command + P, and choose Save as PDF.
