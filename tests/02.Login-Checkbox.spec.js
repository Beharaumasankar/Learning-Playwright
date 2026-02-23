import { test, expect } from '@playwright/test';
import { TextBoxPage } from './pages/TextBoxPage.js';
import { CheckBoxPage } from './pages/CheckBoxPage.js';
import { generateRandomEmail, generateRandomAddress, saveEmail, readEmails } from './utils/emailUtil.js';

test('Open demoqa website', async ({ page }) => {
  const textBox = new TextBoxPage(page);
  await textBox.goto();
  await page.waitForTimeout(1000);

  const checkBox = new CheckBoxPage(page);
  await checkBox.openCheckBox();
  await page.waitForTimeout(1000);
  await checkBox.expandAll();
  await checkBox.toggleByLabel('Select Excel File.doc');
  await page.waitForTimeout(1000);
  await checkBox.toggleByLabel('Select Classified');
  await page.waitForTimeout(1000);
  await checkBox.toggleByLabel('Select Angular');
  await checkBox.toggleByLabel('Select Notes');

  await page.waitForTimeout(1000);
  const resultText = await checkBox.getResultText();
  expect(resultText).toContain('excelFile');
  expect(resultText).toContain('classified');
  expect(resultText).toContain('angular');
  expect(resultText).toContain('notes');

  await checkBox.clickResultText('excelFile');
  await checkBox.clickResultText('classified', true);
  await checkBox.clickResultText('angular', true);
  await checkBox.clickResultText('notes', true);


  // close the page explicitly at the end of the test
  await page.close();

});