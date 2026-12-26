/** The browser every check plays in: the one that is there already, or else Playwright's own. */
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
const HERE = '/opt/pw-browsers/chromium',
  GRAPHICS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
/** a page may take this long to open or to answer: GitHub's machine draws everything without a graphics card */
const PATIENCE = 120000;
export const launch = async (...more: string[]) => {
  const b = await chromium.launch({ executablePath: existsSync(HERE) ? HERE : undefined, args: [...GRAPHICS, ...more] }),
    open = b.newContext.bind(b);
  b.newContext = async (options) => {
    const c = await open(options);
    c.setDefaultTimeout(PATIENCE);
    return c;
  };
  return b;
};
