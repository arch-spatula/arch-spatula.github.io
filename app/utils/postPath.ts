export const getPostPath = (filePath: string, blogsDir: string): string =>
  `/${filePath.replace(`${blogsDir}/`, '').replace(/\.md$/, '')}`;
