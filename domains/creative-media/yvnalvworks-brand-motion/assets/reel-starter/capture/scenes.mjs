// One function per captured scene. EXAMPLE: two scenes of a Roadmap Listicle about Microsoft's free
// "Generative AI for Beginners" course (signed-out GitHub, dark mode, 600 x 680 at 2x). They produce the
// event logs bundled in src/data/capture/ that src/example-walkthrough.tsx uses.
// Replace the SCENES entries per reel and keep the helpers. Before writing a scene, probe the page headless
// to find stable locators and where each anchor sits (references/walkthrough-capture-guide.md, section 5).
// Mark names become highlight boxes and pills in src/post.tsx. Holds (d.hold) are pacing for the edit, not waits.

const REPO = 'https://github.com/microsoft/generative-ai-for-beginners';

/** Scroll an element into view, glide the cursor onto it, mark it, hold. */
async function scrollMark(d, loc, name, { offset = 220, ms = 1000, hold = 1100, dx = 0.35, dy = 0.5 } = {}) {
  await d.scrollToEl(loc, { offset, ms, name });
  await d.hold(250);
  await d.moveToEl(loc, 550, dx, dy);
  await d.mark(name, loc);
  await d.hold(hold);
}

const md = (d, sel, text) => d.page.locator(`article.markdown-body ${sel}`).filter({ hasText: text }).first();

async function showStars(d) {
  const stars = d.page.locator('span').filter({ hasText: /^\s*[\d.,]+k?\s+stars?\s*$/ }).locator('visible=true').first();
  await d.scrollToEl(stars, { offset: 300, ms: 900, name: 'stars' });
  await d.hold(250);
  await d.moveToEl(stars, 600, 0.15, 0.5);
  await d.mark('stars', stars);
  await d.hold(1300);
}

/** Search on GitHub like a person (repository search works signed out; code search does not). */
export async function searchFor(d, query) {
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

/** README -> lesson table row -> click the lesson link -> wait for the lesson page. */
async function openLesson(d, linkName, folder) {
  await d.goto(REPO);
  await d.hold(500);
  // match by folder in the href: link texts wrap and some contain parentheses
  const link = d.page.locator(`article.markdown-body td a[href*="/${folder}/"]`).first();
  await d.scrollToEl(link, { offset: 300, ms: 1300, name: 'lesson table' });
  await d.hold(300);
  await d.mark('row', link);
  // click the middle of the link's FIRST line: wrapped links leave gaps at the center of their box
  const at = await link.evaluate((a) => {
    const q = a.getClientRects()[0];
    return { x: q.left + Math.min(q.width / 2, 40), y: q.top + q.height / 2 };
  });
  await d.moveTo(at.x, at.y, 650);
  await d.hold(300);
  d.log('click', { name: linkName, x: at.x, y: at.y, rect: await d.rect(link) });
  await d.page.mouse.down();
  await d.hold(70);
  await d.page.mouse.up();
  await d.page.waitForURL(new RegExp(folder));
  await d.page.locator('article.markdown-body h1, article.markdown-body h2').first().waitFor();
  await d.page.waitForLoadState('networkidle').catch(() => {});
  d.log('repo', { name: folder });
  await d.hold(700);
}

export const SCENES = {
  // Setup: the star count and the "21 Lessons" heading.
  'cap-readme': async (d) => {
    await d.goto(REPO);
    await d.hold(700);
    await showStars(d);
    await scrollMark(d, md(d, 'h3', '21 Lessons teaching'), 'lessons', { offset: 200, ms: 1100, hold: 1300 });
    await scrollMark(d, md(d, 'a', /^\s*Indonesian\s*$/), 'indonesian', { offset: 300, ms: 900, hold: 1600, dx: 0.5 });
  },

  // Step 1: lesson 01, how LLMs work, the tokenizer example.
  'cap-l01': async (d) => {
    await openLesson(d, 'Introduction to Generative AI and LLMs', '01-introduction-to-genai');
    await scrollMark(d, md(d, 'h2', 'How do large language models work?'), 'how-llm', { offset: 120, ms: 1600, hold: 1200 });
    await scrollMark(d, d.page.locator('article.markdown-body img[alt="Example of tokenization"]').first(), 'tokenizer', { offset: 160, ms: 900, hold: 1800, dx: 0.5 });
  },
};
