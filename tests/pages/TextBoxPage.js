import { expect } from '@playwright/test';

export class TextBoxPage {
  constructor(page) {
    this.page = page;
    this.demoPath = page.locator('path').first();
    this.textBoxListItem = page.getByRole('listitem').filter({ hasText: 'Text Box' });
    this.fullName = page.getByRole('textbox', { name: 'Full Name' });
    this.email = page.getByRole('textbox', { name: 'name@example.com' });
    this.currentAddress = page.getByRole('textbox', { name: 'Current Address' });
    this.permanentAddress = page.locator('#permanentAddress');
    this.submitBtn = page.getByRole('button', { name: 'Submit' });
  }

  async goto() {
    await this.page.goto('https://demoqa.com/');
  }

  async openTextBox() {
    await this.demoPath.click();
    await this.textBoxListItem.click();
  }

  async fillForm({ name, email, currentAddress, permanentAddress }) {
    await this.fullName.click();
    await this.fullName.fill(name);
    await this.email.click();
    await this.email.fill(email);
    await this.currentAddress.click();
    await this.currentAddress.fill(currentAddress);
    await this.permanentAddress.click();
    await this.permanentAddress.fill(permanentAddress);
  }

  async submit() {
    await this.submitBtn.click();
  }

  async getOutputText() {
    return await this.page.locator('#output').textContent();
  }
}
