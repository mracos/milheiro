// Rebuilds on every change, passing its arguments on to `wxt build`. Meant for
// Safari, which the `wxt` dev server does not serve:
//   node scripts/watch-build.mjs -b safari    (or `npm run watch:safari`)
// Each Safari build signs the app with xcodebuild but never installs it, since
// installing opens the app; `npm run safari:install` does that, by hand.
import { spawn } from 'node:child_process';
import { existsSync, watch } from 'node:fs';

const WATCHED = ['entrypoints', 'utils', 'assets', 'modules', 'wxt.config.ts'];
const DEBOUNCE_MS = 200;
const args = process.argv.slice(2);

let running = false;
let again = false;
let timer;

function build() {
  if (running) {
    again = true;
    return;
  }
  running = true;
  const started = Date.now();
  const child = spawn('./node_modules/.bin/wxt', ['build', ...args], {
    stdio: ['ignore', 'ignore', 'inherit'],
  });
  child.on('exit', (code) => {
    running = false;
    console.log(
      code === 0
        ? `built in ${Date.now() - started} ms (wxt build ${args.join(' ')})`
        : `build failed (exit ${code})`,
    );
    if (again) {
      again = false;
      build();
    }
  });
}

for (const path of WATCHED.filter((p) => existsSync(p))) {
  watch(path, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(build, DEBOUNCE_MS);
  });
}
build();
