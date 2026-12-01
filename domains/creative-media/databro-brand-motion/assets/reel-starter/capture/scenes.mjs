// One function per captured scene (EXAMPLE: the six scenes of the 2026-11-30 "5 GitHub repos" reel).
// Replace the SCENES entries per reel and keep the helpers. Each scene starts on github.com/search,
// types like a person, opens the repo, and marks the regions the voiceover talks about; mark names
// become callouts and highlight boxes in src/post.tsx. Before writing a scene, probe the page
// headless to find stable locators and the y position of each README anchor (see
// references/walkthrough-capture-guide.md). Holds (d.hold) are pacing for the edit, not waits.

async function searchFor(d, query) {
  await d.goto('https://github.com/search');
  await d.hold(700);
  const box = d.page.getByPlaceholder('Search GitHub');
  await d.click(box, { name: 'search box', ms: 800 });
  await d.hold(300);
  await d.type(box, query);
  await d.hold(450);
  await d.press('Enter');
  await d.page.locator('[data-testid="results-list"]').waitFor({ state: 'visible' });
  await d.page.waitForLoadState('networkidle').catch(() => {});
  d.log('results', { text: query });
}

async function openRepo(d, fullName) {
  const link = d.page.getByRole('link', { name: fullName, exact: true });
  await d.hold(600);
  await d.click(link, { name: fullName, ms: 750, settle: 350 });
  await d.page.waitForURL(new RegExp(`/${fullName.replace('/', '\\/')}$`, 'i'));
  await d.page.waitForLoadState('networkidle').catch(() => {});
  d.log('repo', { name: fullName });
  await d.hold(900);
}

async function showStars(d) {
  const stars = d.page.locator('span').filter({ hasText: /^\s*[\d.,]+k?\s+stars?\s*$/ }).locator('visible=true').first();
  await d.scrollToEl(stars, { offset: 300, ms: 900, name: 'stars' });
  await d.hold(250);
  await d.moveToEl(stars, 600, 0.15, 0.5);
  await d.mark('stars', stars);
  await d.hold(1300);
}

// Scroll a README element into view, glide the cursor onto it, mark it, hold.
async function scrollMark(d, loc, name, { offset = 220, ms = 1000, hold = 1100, dx = 0.35, dy = 0.5 } = {}) {
  await d.scrollToEl(loc, { offset, ms, name });
  await d.hold(250);
  await d.moveToEl(loc, 550, dx, dy);
  await d.mark(name, loc);
  await d.hold(hold);
}

const md = (d, sel, text) => d.page.locator(`article.markdown-body ${sel}`).filter({ hasText: text }).first();

export const SCENES = {
  // Version B hook + setup: the overwhelming search for "AI engineer".
  'b-hook': async (d) => {
    await searchFor(d, 'AI engineer');
    await d.hold(500);
    const count = d.page.locator('button', { hasText: 'Repositories' }).first();
    await d.moveToEl(count, 700, 0.8, 0.5);
    await d.mark('repo-count', count);
    await d.hold(1600);
    await d.moveTo(560, 600, 500);
    await d.scrollTo(2600, 7000, 'endless results');
    await d.hold(800);
  },

  // Scene 4 (repo 2): rasbt/LLMs-from-scratch.
  'repo2-llms': async (d) => {
    await searchFor(d, 'llms from scratch');
    await openRepo(d, 'rasbt/LLMs-from-scratch');
    await showStars(d);
    const toc = d.page.locator('article.markdown-body h1', { hasText: 'Table of Contents' });
    await d.scrollToEl(toc, { offset: 40, ms: 1200, name: 'table of contents' });
    await d.hold(400);
    const ch4 = d.page.getByRole('cell', { name: /Ch 4: Implementing a GPT Model from Scratch/ }).first();
    await d.scrollToEl(ch4, { offset: 260, ms: 900, name: 'ch4' });
    await d.moveToEl(ch4, 650, 0.6, 0.5);
    await d.mark('gpt-chapter', ch4);
    await d.hold(1400);
    const hw = d.page.locator('article.markdown-body p', { hasText: 'conventional laptops' }).first();
    await d.scrollToEl(hw, { offset: 280, ms: 1300, name: 'hardware' });
    await d.hold(400);
    await d.selectText(hw, 'run on conventional laptops', { name: 'laptop' });
    await d.mark('laptop', hw);
    await d.hold(1800);
  },
  // Scene 3 (repo 1): microsoft/generative-ai-for-beginners.
  'repo1-genai': async (d) => {
    await searchFor(d, 'generative ai for beginners');
    await openRepo(d, 'microsoft/generative-ai-for-beginners');
    await showStars(d);
    await scrollMark(d, md(d, 'h3', '21 Lessons teaching'), 'lessons', { offset: 200, ms: 1100, hold: 1300 });
    await scrollMark(d, md(d, 'td', /^\s*Retrieval Augmented Generation \(RAG\) and Vector Databases\s*$/), 'rag', { offset: 240, ms: 1600, hold: 1000 });
    await scrollMark(d, md(d, 'td', /^\s*AI Agents\s*$/), 'agents', { offset: 300, ms: 700, hold: 1000 });
    await scrollMark(d, md(d, 'a', /^\s*Indonesian\s*$/), 'indonesian', { offset: 300, ms: 1600, hold: 1600, dx: 0.5 });
  },

  // Scene 5 (repo 3): NirDiamant/RAG_Techniques.
  'repo3-rag': async (d) => {
    await searchFor(d, 'rag techniques');
    await openRepo(d, 'NirDiamant/RAG_Techniques');
    await showStars(d);
    await scrollMark(d, md(d, 'h1', 'Advanced RAG Techniques'), 'title', { offset: 160, ms: 1100, hold: 1100 });
    await scrollMark(d, md(d, 'h3', 'Foundational RAG Techniques'), 'foundational', { offset: 160, ms: 1400, hold: 900 });
    const iter = md(d, 'h3', 'Iterative and Adaptive Techniques');
    await d.moveTo(560, 600, 400);
    await d.scrollToEl(iter, { offset: 160, ms: 4200, name: 'notebook list' });
    await d.hold(300);
    await scrollMark(d, md(d, 'p', 'Agentic RAG with Contextual AI'), 'agentic', { offset: 260, ms: 1300, hold: 1400 });
  },

  // Scene 6 (repo 4): huggingface/agents-course (second search result).
  'repo4-agents': async (d) => {
    await searchFor(d, 'agents course');
    await openRepo(d, 'huggingface/agents-course');
    await showStars(d);
    await scrollMark(d, md(d, 'p', 'The course is divided into'), 'units', { offset: 200, ms: 1000, hold: 1200 });
    await scrollMark(d, md(d, 'p', "it's free"), 'free', { offset: 260, ms: 600, hold: 1200, dx: 0.2 });
    await scrollMark(d, md(d, 'td', 'Create, Test and Certify Your Agent'), 'cert', { offset: 260, ms: 1200, hold: 1800, dx: 0.5 });
  },

  // Scene 7 (repo 5): Shubhamsaboo/awesome-llm-apps, then the green Code button for "clone".
  'repo5-apps': async (d) => {
    await searchFor(d, 'awesome llm apps');
    await openRepo(d, 'Shubhamsaboo/awesome-llm-apps');
    await showStars(d);
    await scrollMark(d, md(d, 'p', '100+ open-source AI agents'), 'hundred', { offset: 220, ms: 1100, hold: 1300, dx: 0.2 });
    await scrollMark(d, md(d, 'h3', 'Starter AI Agents'), 'starter', { offset: 140, ms: 1300, hold: 600 });
    const rag = md(d, 'h3', 'RAG (Retrieval Augmented Generation)');
    await d.moveTo(560, 600, 400);
    await d.scrollToEl(rag, { offset: 140, ms: 4200, name: 'app list' });
    await d.hold(700);
    const code = d.page.getByRole('button', { name: /^Code$/ }).locator('visible=true').first();
    await d.scrollToEl(code, { offset: 260, ms: 1500, name: 'back to code' });
    await d.hold(300);
    await d.click(code, { name: 'code button', ms: 700 });
    const url = d.page.locator('input[value$="awesome-llm-apps.git"]').locator('visible=true').first();
    await url.waitFor({ state: 'visible' });
    await d.hold(350);
    await d.moveToEl(url, 500, 0.4, 0.5);
    await d.mark('clone', url);
    await d.hold(1800);
    await d.press('Escape');
    await d.hold(400);
  },
};
