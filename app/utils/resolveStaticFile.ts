import { statSync } from 'fs';
import { join, posix } from 'path';

const isFile = (filePath: string): boolean => statSync(filePath, { throwIfNoEntry: false })?.isFile() ?? false;

export const resolveStaticFile = (distDir: string, requestUrl = '/'): string | undefined => {
  const [pathname] = requestUrl.split('?', 1);
  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    return undefined;
  }
  if (decodedPath.includes('\0')) return undefined;

  const path = posix.normalize(`/${decodedPath.replace(/\\/g, '/')}`);
  const fullPath = join(distDir, path === '/' ? 'index.html' : path);
  if (isFile(fullPath)) return fullPath;

  const htmlPath = `${fullPath}.html`;
  return !path.endsWith('/') && isFile(htmlPath) ? htmlPath : undefined;
};
