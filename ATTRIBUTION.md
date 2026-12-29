# Attribution

This file lists the external specifications, tools, and references used to build and document `runbook-skills`. Listing a source here documents provenance and does not imply endorsement.

## Standards & Specifications

| Source | Scope |
| --- | --- |
| [Agent Skills Specification](https://agentskills.io/specification) | Skill directory structure (`SKILL.md`, `references/`, `scripts/`, `templates/`) and YAML frontmatter format. |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) (W3C) | Accessibility guidelines for keyboard navigation, color contrast, focus visibility, and semantic controls. |
| [Media Queries Level 5 (`prefers-reduced-motion`)](https://www.w3.org/TR/mediaqueries-5/#prefers-reduced-motion) (W3C) | Reduced-motion behavior across transitions and scroll effects. |
| [CSS Transitions](https://www.w3.org/TR/css-transitions-1/), [CSS View Transitions](https://www.w3.org/TR/css-view-transitions-1/), & [Web Animations](https://www.w3.org/TR/web-animations-1/) (W3C) | Interruptible transitions, theme reveals, and browser animation primitives. |
| [GitHub Pages Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) | Static site deployment via `actions/upload-pages-artifact` and `actions/deploy-pages`. |

## Tools & Host Conventions

Installation guides and examples reference [Skills CLI](https://github.com/vercel-labs/skills), [Claude Code](https://code.claude.com/docs/en/skills), [Codex](https://developers.openai.com/codex/skills/), and [Cursor](https://cursor.com/docs/skills). Each tool remains subject to its publisher's license and terms.

## Curriculum & UX References

- **Interface & Navigation**: Informed by [Notion Search](https://www.notion.com/help/search), [GitHub Code Navigation](https://docs.github.com/en/repositories/working-with-files/using-files/navigating-code-on-github), [Nielsen Norman Group on visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), and [USWDS Tables](https://designsystem.digital.gov/components/table/).
- **Agentic Workflows & Context**: Informed by [Anthropic — Building Effective Agents](https://www.anthropic.com/research/building-effective-agents), [OpenAI — Conversation State](https://developers.openai.com/api/docs/guides/conversation-state), [Context Compaction](https://developers.openai.com/api/docs/guides/compaction), and [ChatGPT Memory](https://help.openai.com/en/articles/8590148-memory-in-chatgpt).
- **Visual Input Examples**: Informed by [Vision Transformers](https://research.google/blog/transformers-for-image-recognition-at-scale/), [OpenAI Image Inputs](https://developers.openai.com/api/docs/guides/images-vision), and [Gemini Video Understanding](https://ai.google.dev/gemini-api/docs/video-understanding).

## Original Assets

The Runbook Skills wordmark (`assets/logo.svg`), book icon (`assets/favicon.svg`), illustrations (`assets/art.svg`), stylesheets, and dashboard scripts were created specifically for this repository under the [MIT License](LICENSE).

## Attribution Rules

- Cite primary sources whenever adding new technical standards or references.
- Preserve existing license notices in [LICENSE](LICENSE).
- Do not include third-party assets with unclear licensing.
