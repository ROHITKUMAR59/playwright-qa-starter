// Run `npm run check` before Day 1. It tells you what is missing.
const problems = [];

const major = Number(process.versions.node.split('.')[0]);
if (major < 22) problems.push(`Node ${process.versions.node} is too old. Install Node 24 LTS from https://nodejs.org`);

try {
  const { chromium } = await import('@playwright/test');
  const browser = await chromium.launch();
  await browser.close();
} catch (error) {
  problems.push(
    error.code === 'ERR_MODULE_NOT_FOUND'
      ? 'Packages are missing. Run: npm install'
      : `Chromium did not start. Run: npx playwright install chromium\n  ${String(error.message).split('\n')[0]}`,
  );
}

if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join('\n'));
  console.error('\nMore help: docs/setup.md');
  process.exit(1);
}
console.log(`✓ Node ${process.versions.node}\n✓ Chromium starts\nYou are ready for Day 1.`);
