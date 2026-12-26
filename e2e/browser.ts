/** The browser every check plays in: the one that is there already, or else Playwright's own. */
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
const HERE = '/opt/pw-browsers/chromium',
  GRAPHICS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
export const launch = (...more: string[]) => chromium.launch({ executablePath: existsSync(HERE) ? HERE : undefined, args: [...GRAPHICS, ...more] });
