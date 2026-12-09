# GitHub growth plan

The goal is not a large follower count. The goal is a small, credible GitHub presence that
supports the writing, the open-source examples, and future consulting work.

## Positioning

> Senior Java backend engineer writing about AI integration for existing Spring Boot systems.

Everything on GitHub should reinforce that sentence: repos, READMEs, pinned projects, profile,
and the issues/PRs you leave on other projects.

## 90-day plan

### Weeks 1–2: foundations

- Create the profile README (`<username>/<username>` repository). Start from the published
  profile at [SakuraObjectNotFound](https://github.com/SakuraObjectNotFound/SakuraObjectNotFound).
- Create the first real repo: `spring-boot-rag-pgvector`. Add a description, topics,
  MIT license, CI, and a quick start that works.
- Publish the matching article and link both ways.
- Pin the repo and the site on the profile.

### Weeks 3–6: cadence

- Two articles per week. One of them should produce a code change in a repo.
- Improve one repo per week: tests, error handling, a screenshot/GIF, a `docker compose up`
  path that works on a clean machine.
- Open 1–2 **substantive** PRs or issues in projects you actually use (Spring AI, LangChain4j,
  pgvector docs). Fix a real bug, add a missing example, improve a confusing paragraph. Do not
  mass-comment or open drive-by PRs.

### Weeks 7–12: second and third repos

- `spring-ai-tool-calling`: read-only tools, validation, and a guardrail example.
- `wechat-miniprogram-ai-backend`: auth, rate limiting, WebSocket streaming notes.
- Publish a short demo (GIF or a 60-second video) for each repo.
- Share the articles in relevant communities (r/java, Hacker News, LinkedIn, dev.to). Answer
  questions; do not drop links and leave.

## Repo checklist

Every public repo should have:

- [ ] A name that says what it does.
- [ ] A one-line description.
- [ ] Topics (`spring-ai`, `rag`, `pgvector`, `java`).
- [ ] README: what it is, why it exists, quick start, architecture, limitations, license.
- [ ] A license (MIT is fine for examples).
- [ ] A build that works from a clean clone (`mvn test`, `npm run build`, etc.).
- [ ] CI (GitHub Actions) that runs the build on push.
- [ ] A screenshot, GIF, or curl transcript for anything visual.
- [ ] A link to the corresponding article, and a link back from the article.
- [ ] No secrets, no `.env`, no generated `target/` or `node_modules/`.

## Contribution strategy

- **Fix real problems.** Read the issue, reproduce it, add a test.
- **Keep PRs small.** One concern per PR; explain the before/after.
- **Be useful in issues.** A minimal reproduction is worth more than an opinion.
- **Do not ask for stars or follows.** The work should earn them.
- **Do not use follow-for-follow or bought stars.** It is visible and it damages trust.

## Metrics

Review monthly, not daily:

- Stars, forks, and clones (GitHub Insights → Traffic).
- Referrals from the site to GitHub and from GitHub to the site.
- Issues/PRs that led to a real conversation.
- Email replies or consulting leads.

Do not optimize for follower count. A repo with 20 real users and one inbound lead is better
than 2,000 fake stars.

## Anti-patterns

- Empty repos created to look busy.
- AI-generated READMEs with no runnable code.
- Mass PRs to popular repos that only change whitespace.
- Buying stars/followers.
- Publishing a tutorial without a repo and a repo without a tutorial.
