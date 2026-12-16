# Landing page coverage and GEO audit

Use this reference when writing a full product page, reviewing an SEO/GEO plan, or checking whether a page handoff covers the project guide. The current Library guides and latest project instructions remain the source of truth.

## Research and keyword planning

- Confirm the page's product, target market, primary intent, user goal, language, and device context. Use the latest user keyword table and current product facts.
- When competitor research is requested, compare 3–5 relevant pages. Record URLs and separate visible page facts, vendor claims, and independently verified behavior. Review SEO Title, H1/H2, Hero promise and CTA, Features, How To, Use Cases, examples, and FAQs. Exclude navigation and footer boilerplate.
- Classify terms by role: core page terms; broad category terms; high-fit scenario/workflow terms; cross-platform, conflicting, or off-topic terms. Place terms according to intent and avoid thin pages for each long-tail query.
- Research unfamiliar creator wording with current first-party or creator-community examples. Use official sources for current product, platform, legal, or policy claims. Do not use a competitor report as proof of Virash capability.
- Give each important keyword a primary section. Report exact matches separately from plurals/semantic variants; distinguish nested phrases from independent placements. List off-topic gaps for completeness, but do not recommend forcing them into the page.

## Eight editorial checks

1. **Replace internal shorthand with visible actions.** Use a plain verb and name what the user or product does. Say `templates that update in real time`, not internal wording such as `TikTok trend references`.
2. **Make every body stand on its own.** Name the feature, subject, and object before using pronouns. State the comparison baseline or remove the comparison.
3. **Use verbs with concrete objects.** Remove nested explanations and abstract nouns when a direct action says the same thing. Keep the user benefit when simplifying.
4. **Read the whole page for repetition.** Avoid repeating the same input list, product nouns, sentence openings, or benefit across neighboring modules. Preserve required keywords and approved wording.
5. **State general capabilities generally.** Use `your reference video` or `the original clip` for general capability; mention platforms where describing link support or aspect ratios.
6. **Keep instructions in action order.** Group each action with its example and place later choices, such as aspect ratio selection, after editing. Do not imply a social posting integration unless confirmed.
7. **Keep point of view consistent.** Use `Virash` for product actions and `you` for reader choices. Let one sentence lead naturally into the next.
8. **Control repeated terms and sentence patterns.** Aim for three or fewer uses of a meaningful word across the page and two or fewer within one module, except required product names and keywords. Vary adjacent headings and bodies without making the copy less clear.

## Full-page editorial and SEO checks

- Report Feature H3 keyword matches separately from body matches. For five cards, aim for one or two topical H3s and one or two exact primary keyword mentions in the bodies. Exclude other sections. State any natural exceptions without forcing terms. Check platform terms across Features and FAQ against the latest approved list.
- Check that each H3 answers its H2. Who calls for an audience and optional goal. What calls for a use, format or result. Verify the heading preserves every central benefit, including both customization and editing when relevant. Preserve approved headings and omit extra labels.

- Verify the finalized title, H1, Meta, Hero and CTA together. Keep the main keyword where required and preserve fixed titles verbatim.
- Verify applicable title, body and card limits with a script. FAQ answers and opening sentences have no length target or limit. Check that the first sentence gives a short, direct answer. Review completeness, clarity, paragraph structure and repetition. Never fail an FAQ for its word count. Scan for em dashes, unnecessary hyphens, forbidden punctuation, accidental HTML entities, and invalid symbols.
- Confirm the Hero includes the primary keyword when required, keeps the supported input sequence clear, avoids overlapping inputs, and does not contradict supported formats or platform access.
- For the Features and Use Cases section H2s, allow a question or a statement without forced alternation. Do not apply this check to H3s. Check individual Feature titles for distinct capabilities and Use Case titles for concrete scenarios or outcomes. Remove unrequested Tab labels or audience prefixes from Use Cases. Do not impose an initial verb or a syntax quota. Preserve approved titles.
- Check Features and Use Cases for scope before delivery. Revise any failure and recount the affected fields.
  1. Remove unrequested creative examples, invented scenes and sample prompts.
  2. Check that no general capability has been narrowed to a single industry or video format.
  3. Confirm that other creators in the intended category can recognize the same need.
  4. Read the copy without any requested example. The product value should still be clear.
  5. Verify that concrete details come from real controls, mechanisms and results.
  6. Keep the focus on product value. Move lists of creative ideas out of landing page copy.
- Check that editing before and after generation is accurately distinguished. Remove duplicate benefits, disconnected final sentences and unsupported claims about speed or outcomes.
- Confirm each Feature starts with a concrete benefit, explains how the product delivers it, and adds a useful fact or result. Related specs belong together. Do not use the same capability as the main point in multiple Features.
- Confirm How To includes every required input and action in interface order. Cards are self-contained and balanced; sequential steps are used only for a genuinely linear workflow.
- Confirm Use Cases begin with user-approved directions, keep approved titles, map complementary keywords, express distinct user motives, and add detail beyond each title.
- Confirm FAQs use sentence case, directly answer in the first paragraph, explicitly name Virash or the feature, and add one distinct fact after a blank line. Yes/no answers begin with `Yes.` or `No.`. Separate Virash support from platform terms and legal restrictions; verify changing policies from official sources and give a confirmed alternative action where possible.
- Check the Bottom CTA heading in isolation. Require a natural match to the main keyword, a meaningful part or a close variant. Record the matched phrase. Generic fragments or occurrences only in the body or button fail. Use a statement or call to action and avoid copying the Hero.
- Confirm each CTA matches its destination. Use `Download` only for downloads and `Free` only for a verified offer. Do not copy the Hero into the bottom CTA.
- After a full-page draft, include keyword counts and percentages for exact, partial/semantic, and missing terms, placement for important terms, and a short prioritized list of natural opportunities.

## Technical GEO implementation checklist

Use only when the request includes technical SEO/GEO review or implementation planning. Keep these points separate from copy claims; a copy edit does not implement them.

- Keep one semantic H1 followed by properly nested H2/H3 headings.
- Serve core landing page copy, How To cards, FAQs, and JSON-LD in the initial HTTP 200 HTML using SSR or SSG. Do not make core text client-render-only or fetch FAQ answers only after a click.
- Review `robots.txt`, CDN, and WAF behavior so relevant search and AI crawlers are not unintentionally blocked. Current guide names include `Googlebot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, and `Perplexity-User`.
- Use Schema.org to clarify entities: site-level `Organization` with consistent `sameAs`, page-level `SoftwareApplication`, and `FAQPage` only when matching FAQ content is visible on the page. Do not distort page design for deprecated HowTo rich results. Treat `llms.txt` as low priority unless new evidence changes that decision.
- Make quarterly updates substantive when features or templates change, then update visible dates and sitemap `lastmod`. Do not refresh a date without changing the content.
- Keep Virash, tool, and category names consistent across owned and relevant off-site sources. For GEO planning, identify legitimate supporting sources and entity signals; do not create low-quality mentions or unsupported associations.
- When the task includes off-site GEO strategy, prioritize authentic entity mentions and references from credible creator, review, or industry sources. Keep the brand-to-category relationship consistent; do not manufacture mentions, testimonials, or backlinks.
