# Attribution

Primary specifications and official documentation referenced by `runbook-skills`. This ledger documents foundational references and their scope without implying external endorsement or affiliation.

| Reference and publisher | Relevant scope |
|---|---|
| [Agent Skills Specification](https://agentskills.io/specification) — Agent Skills project | Portable skill directory structure (`SKILL.md`, `references/`, `scripts/`, `templates/`) and YAML frontmatter metadata contract. |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — W3C | Accessibility conformance criteria for keyboard navigation, contrast, focus management, and semantic controls. |
| [Media Queries Level 5 (`prefers-reduced-motion`)](https://www.w3.org/TR/mediaqueries-5/#prefers-reduced-motion) — W3C CSS Working Group | Reduced-motion accessibility fallbacks across all UI transitions and scroll reveals. |
| [CSS Transitions Level 1](https://www.w3.org/TR/css-transitions-1/) & [CSS Easing Functions Level 1](https://www.w3.org/TR/css-easing-1/) — W3C CSS Working Group | Interruptible transition semantics and custom cubic-bezier easing curves. |
| [GitHub Pages Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) — GitHub Docs | Static deployment workflow via `actions/upload-pages-artifact` and `actions/deploy-pages`. |

## Dashboard

The local search behavior adapts the user-supplied smart search example to the Runbook catalog. The curved navigation follows the supplied light and dark reference. The site uses its own styles, illustrations and browser JavaScript.

The smiling book mark, wordmark and illustrations in `assets/` were created for Runbook. The GitHub mark identifies the repository link. [Notion search](https://www.notion.com/help/search), [GitHub code navigation](https://docs.github.com/en/repositories/working-with-files/using-files/navigating-code-on-github) and the [GitHub Actions visualization graph](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-the-visualization-graph) informed the interaction design. Interaction references include the local [Orrerykit motion guide](skills/design/orrerykit-ui-design/references/motion.md), [Web Animations](https://www.w3.org/TR/web-animations-1/) and [CSS View Transitions](https://www.w3.org/TR/css-view-transitions-1/).

## Host & CLI References

The README and learning platform reference [Skills CLI](https://github.com/vercel-labs/skills), [Claude Code](https://code.claude.com/docs/en/skills), [Codex CLI](https://developers.openai.com/codex/skills/), and [Cursor](https://cursor.com/docs/skills) for installation paths and host discovery conventions. Those tools remain under their respective publishers' terms.

## Source-Use Rules

- Cite primary sources alongside new technical mechanisms.
- Preserve existing MIT notices in [LICENSE](LICENSE).
- Never copy third-party proprietary workflows or include assets with unresolved licensing.

## Layout and curriculum references

- [Nielsen Norman Group on visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), [USWDS tables](https://designsystem.digital.gov/components/table/) and [responsive data table patterns](https://blog.logrocket.com/improving-responsive-data-table-ux-css/) informed action contrast and adaptive row disclosures.
- [Anthropic on orchestrators and workers](https://www.anthropic.com/research/building-effective-agents) informed the ownership and delegation example.
- [Conversation state](https://developers.openai.com/api/docs/guides/conversation-state), [context compaction](https://developers.openai.com/api/docs/guides/compaction) and [ChatGPT memory](https://help.openai.com/en/articles/8590148-memory-in-chatgpt) distinguish request context from saved information.
- [Vision Transformers](https://research.google/blog/transformers-for-image-recognition-at-scale/), [image inputs](https://developers.openai.com/api/docs/guides/images-vision) and [video sampling](https://ai.google.dev/gemini-api/docs/video-understanding) describe examples of visual processing. Specific implementations vary.
