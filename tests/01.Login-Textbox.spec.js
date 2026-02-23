
import { test, expect } from '@playwright/test';
import { TextBoxPage } from './pages/TextBoxPage.js';
import { generateRandomEmail, generateRandomAddress, saveEmail, readEmails } from './utils/emailUtil.js';

test('Open demoqa website', async ({ page }) => {
  const textBox = new TextBoxPage(page);
  await textBox.goto();
  await page.waitForTimeout(1000);
  await textBox.openTextBox();
  const data = {
    name: 'Umasankar',
    email: generateRandomEmail('gmail.com'),
    currentAddress: generateRandomAddress(),
    permanentAddress: generateRandomAddress(),
  };
  await textBox.fillForm(data);
  await textBox.submit();

  const output = await textBox.getOutputText();
  expect(output).toContain(data.currentAddress);
  // Save the generated email for reuse
  saveEmail(data.email);
  // Verify the email was saved to the JSON file
  const emails = readEmails();
  expect(emails.map(e => e.email)).toContain(data.email);

  // close the page explicitly at the end of the test
  await page.close();

});