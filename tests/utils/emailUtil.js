import fs from 'fs';
import path from 'path';

function randomString(len = 8) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let s = '';
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

export function generateRandomEmail(domain = 'example.com') {
  return `${randomString(8)}@${domain}`;
}

export function saveEmail(email, relativeFilePath = 'tests/data/emails.json') {
  const fullPath = path.resolve(process.cwd(), relativeFilePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  let arr = [];
  if (fs.existsSync(fullPath)) {
    try {
      arr = JSON.parse(fs.readFileSync(fullPath, 'utf8')) || [];
    } catch (e) {
      arr = [];
    }
  }
  arr.push({ email, createdAt: new Date().toISOString() });
  fs.writeFileSync(fullPath, JSON.stringify(arr, null, 2), 'utf8');
  return fullPath;
}

export function readEmails(relativeFilePath = 'tests/data/emails.json') {
  const fullPath = path.resolve(process.cwd(), relativeFilePath);
  if (!fs.existsSync(fullPath)) return [];
  try {
    return JSON.parse(fs.readFileSync(fullPath, 'utf8')) || [];
  } catch (e) {
    return [];
  }
}
