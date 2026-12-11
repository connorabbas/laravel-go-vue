---
name: stage-commits
description: "Plan conventional commits for the current working-tree changes in this project. Use when the user wants to commit, group, or stage work in progress (\"stage commits\", \"how should I split these changes\", \"give me commit messages\"). Produces a grouped commit plan with ready-to-paste conventional commit messages; stages hunks only when asked, and never commits."
---

# Stage Commits

Plan a set of conventional commits for the current changes, grouped appropriately.

## Hard rules

- **Never run `git commit`.** The user commits himself.
- **Do not stage anything until the user prompts for it.** The first deliverable is the plan alone.
- When the user does ask, stage that group only (`git add -p` / `git add <paths>`), then confirm what is staged and hand him the message to write.

## Process

1. Inspect the working tree: `git status --short`, `git diff`, `git diff --cached`, and `git log --oneline -15` to match the repo's existing message style.
2. Group the changes by logical unit of work, not by file. One coherent change per commit.
3. Order the groups so that **tests and `.ai/rules` updates come last**.
4. Present the plan: for each group, the files/hunks it covers and a **concise** conventional commit message (`type(scope): subject`). No bodies unless something genuinely needs explaining.

## Output shape

```
1. feat(admin): add popular product bubble uploads
   - app/Http/Controllers/Admin/...
   - resources/assets/js/inertia/pages/admin/...

2. test: cover bubble upload validation
   - tests/Feature/Admin/...

3. docs(rules): record media upload constraints
   - .ai/rules/admin.md
```

Then stop and wait. Stage on request, one group at a time.
