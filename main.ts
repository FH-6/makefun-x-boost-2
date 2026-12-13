// make.fun X boost bounty entry: hand in the four published quote-post URLs.
import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  const data = JSON.parse(await readFile(join(sourceDir, 'POSTS.json'), 'utf8'));
  if (
    data === null ||
    typeof data !== 'object' ||
    Array.isArray(data) ||
    !Array.isArray(data.posts) ||
    data.posts.length < 1 ||
    data.posts.length > 4 ||
    !data.posts.every((post) => typeof post === 'string')
  ) {
    throw new Error('Invalid POSTS.json: expected an object with a posts array of 1 to 4 strings.');
  }

  await mkdir(outputDir, { recursive: true });
  await copyFile(join(sourceDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
  process.exitCode = 0;
} catch (error) {
  console.error('Failed to copy POSTS.json:', error);
  process.exitCode = 1;
}
