import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { resolveStaticFile } from './resolveStaticFile';

describe('resolveStaticFile', () => {
  let distDir: string;

  beforeAll(() => {
    distDir = mkdtempSync(join(tmpdir(), 'blog-static-'));
    mkdirSync(join(distDir, '2026-02-13'));
    for (const filePath of ['index.html', 'style.css', '2026-02-13/머메이드.html']) {
      writeFileSync(join(distDir, filePath), '');
    }
  });

  afterAll(() => {
    rmSync(distDir, { recursive: true, force: true });
  });

  it('serves both post URLs and ignores the query string', () => {
    const postPath = `/2026-02-13/${encodeURIComponent('머메이드')}`;
    const htmlFile = join(distDir, '2026-02-13', '머메이드.html');
    expect(resolveStaticFile(distDir, `${postPath}?from=search`)).toBe(htmlFile);
    expect(resolveStaticFile(distDir, `${postPath}.html`)).toBe(htmlFile);
  });

  it('keeps the home and asset routes and reports missing files', () => {
    expect(resolveStaticFile(distDir, '/')).toBe(join(distDir, 'index.html'));
    expect(resolveStaticFile(distDir, '/style.css?v=1')).toBe(join(distDir, 'style.css'));
    expect(resolveStaticFile(distDir, '/2026-02-13/missing')).toBeUndefined();
    expect(resolveStaticFile(distDir, '/2026-02-13/missing.png')).toBeUndefined();
  });
});
