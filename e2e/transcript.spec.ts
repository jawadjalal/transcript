import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
async function axe(page: Page) {
  // let entrance animations finish so contrast is measured on final colours
  await page.waitForTimeout(1600);
  const r = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  return r.violations.map(v => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | ')}`);
}

const PAGES: Array<[string, string]> = [
  ['gallery, light', '/?f=gallery&theme=light'],
  ['gallery, dark', '/?f=gallery&theme=dark'],
  ['every block waiting, light', '/?f=all&state=waiting&theme=light'],
  ['every block waiting, dark', '/?f=all&state=waiting&theme=dark'],
  ['every block working', '/?f=all&state=working&theme=light'],
  ['every block reviewing, dark', '/?f=all&state=reviewing&theme=dark'],
  ['every block delegating', '/?f=all&state=delegating&theme=light'],
  ['right to left', '/?f=gallery&dir=rtl&theme=light'],
];
for (const [name, url] of PAGES) {
  test(`axe: ${name}`, async ({ page }) => {
    await page.goto(url);
    await expect(page.locator('.ct-row').first()).toBeVisible();
    expect(await axe(page)).toEqual([]);
  });
}

test('axe: a live run, mid-swarm and at the end', async ({ page }) => {
  await page.goto('/?f=live&speed=3&theme=light');
  await expect(page.locator('.ct-swarm').first()).toBeVisible({ timeout: 15_000 });
  expect(await axe(page)).toEqual([]);
  await expect(page.locator('.ct-prose').getByText(/Passkeys are in/)).toBeVisible({ timeout: 30_000 });
  expect(await axe(page)).toEqual([]);
});

test('a live run announces states and the finished reply', async ({ page }) => {
  await page.goto('/?f=live&speed=4');
  const log = page.getByRole('log');
  await expect(log).toContainText(/Agents working|Reviewing|Needs you/, { timeout: 30_000 });
  await expect(log).toContainText(/Captain: Passkeys are in/, { timeout: 30_000 });
  expect((await log.textContent())!.length).toBeLessThan(2000);
});

test('approve a plan from the keyboard', async ({ page }) => {
  await page.goto('/?f=block&type=plan&state=waiting');
  const grip = page.getByRole('button', { name: /^Move / }).first();
  await grip.focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('button', { name: /^Move / }).nth(1)).toBeFocused();
  await page.locator('[data-block="fx-plan"]').focus();
  await page.keyboard.press('Enter');
  const acts = await page.evaluate(() => (window as unknown as { actions: Array<{ action: string }> }).actions.map(a => a.action));
  expect(acts).toEqual(['reorder', 'approve']);
});

test('drag a plan step to reorder it', async ({ page }) => {
  await page.goto('/?f=block&type=plan&state=waiting');
  const grips = page.locator('.ct-grip');
  const a = await grips.nth(0).boundingBox(), b = await grips.nth(2).boundingBox();
  await page.mouse.move(a!.x + 8, a!.y + 8); await page.mouse.down();
  await page.mouse.move(a!.x + 8, b!.y + 20, { steps: 8 }); await page.mouse.up();
  const acts = await page.evaluate(() => (window as unknown as { actions: Array<{ action: string }> }).actions.map(a => a.action));
  expect(acts).toContain('reorder');
});

test('before and after slider: drag and keys', async ({ page }) => {
  await page.goto('/?f=block&type=preview&state=waiting');
  const s = page.getByRole('slider', { name: 'Before and after' });
  await s.focus(); await page.keyboard.press('Home');
  await expect(s).toHaveAttribute('aria-valuenow', '0');
  const box = (await page.locator('.ct-win-b').boundingBox())!;
  const h = (await s.boundingBox())!;
  await page.mouse.move(h.x + 1, box.y + box.height / 2); await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height / 2, { steps: 6 }); await page.mouse.up();
  const v = Number(await s.getAttribute('aria-valuenow'));
  expect(v).toBeGreaterThan(60); expect(v).toBeLessThan(80);
});

test('jump to latest after scrolling up a long thread', async ({ page }) => {
  await page.goto('/?f=big&n=3000');
  const sc = page.locator('.ct-sc');
  await expect(page.locator('.ct-row').first()).toBeVisible();
  expect(await page.locator('.ct-row').count()).toBeLessThan(80);
  await sc.evaluate(el => { el.scrollTop = 0; el.dispatchEvent(new Event('scroll')); });
  const chip = page.getByRole('button', { name: 'Jump to latest' });
  await expect(chip).toBeVisible();
  await chip.click();
  await expect(chip).toBeHidden({ timeout: 5000 });
  const gap = await sc.evaluate(el => el.scrollHeight - el.scrollTop - el.clientHeight);
  expect(gap).toBeLessThan(48);
});

test('right to left mirrors the gutter', async ({ page }) => {
  await page.goto('/?f=gallery&dir=rtl');
  const pad = await page.locator('.ct-tb').first().evaluate(el => { const s = getComputedStyle(el); return [s.paddingLeft, s.paddingRight]; });
  expect(pad[0]).toBe('0px');
  expect(parseFloat(pad[1]!)).toBeGreaterThan(30);
});

test('reduced motion stops the motion', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5174/?f=all&state=working');
  const d = await page.locator('.ct').evaluate(el => getComputedStyle(el).getPropertyValue('--captain-duration-slow').trim());
  expect(d).toBe('0ms');
  const anim = await page.locator('.ct-caret').first().evaluate(el => getComputedStyle(el).animationIterationCount);
  expect(anim).toBe('1');
  await ctx.close();
});

test('dark theme reads the dark tokens', async ({ page }) => {
  await page.goto('/?f=gallery&theme=dark');
  const bg = await page.locator('.ct').evaluate(el => getComputedStyle(el).backgroundColor);
  expect(bg).toBe('rgb(14, 15, 17)');
});
