import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default {
  turbopack: { root: projectRoot },
  outputFileTracingRoot: projectRoot,
  ...(basePath && {
    basePath,
    output: 'export',
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};
