import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { MECHANICS } from '../../assets/js/mechanics.js';
for (const [order,id] of MECHANICS.entries()) {
  test(`mechanics ${order+1}: ${id} content, quiz, illustrations and navigation`, async ({page}) => {
    const errors=[]; page.on('pageerror', e=>errors.push(e.message));
    const metadata=JSON.parse(await readFile(`content/topics/${id}.json`,'utf8'));
    await page.goto(`/topic.html?id=${id}`);
    await expect(page.locator('h1')).toHaveText(metadata.title);
    await expect(page.locator('#lesson-status')).toBeEmpty();
    expect(await page.locator('.topic-content h2').count()).toBeGreaterThanOrEqual(5);
    await page.locator('summary').click();
    await expect(page.locator('details')).toHaveAttribute('open','');
    const images=page.locator('.topic-content img');
    for (const img of await images.all()) {
      await expect(img).toHaveAttribute('alt',/.+/);
      await expect.poll(()=>img.evaluate(el=>el.complete && el.naturalWidth>0)).toBe(true);
    }
    const wrong=(metadata.quiz.answer+1)%metadata.quiz.options.length;
    await page.getByRole('button',{name:metadata.quiz.options[wrong],exact:true}).click();
    await expect(page.locator('#quiz-feedback')).toContainText('Yanlış');
    await page.getByRole('button',{name:metadata.quiz.options[metadata.quiz.answer],exact:true}).click();
    await expect(page.locator('#quiz-feedback')).toContainText(metadata.quiz.explanation);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator('.mechanics-nav')).toContainText(`${order+1} / 10`);
    if(order<9) await expect(page.getByRole('link',{name:'Növbəti dərs →'})).toHaveAttribute('href',`topic.html?id=${MECHANICS[order+1]}`);
    if(order>0) await expect(page.getByRole('link',{name:'← Əvvəlki dərs'})).toHaveAttribute('href',`topic.html?id=${MECHANICS[order-1]}`);
    expect(errors).toEqual([]);
  });
}
test('mechanics index reaches the first lesson',async({page})=>{
  await page.goto('/'); await page.getByRole('link',{name:'Mexanika dərslərinə başla →'}).click();
  await expect(page.locator('#mechanics ol li')).toHaveCount(10);
  await page.locator('#mechanics li a').first().click();
  await expect(page.locator('h1')).toHaveText('Kütlə, həcm və sıxlıq');
});
