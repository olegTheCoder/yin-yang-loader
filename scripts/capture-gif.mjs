import { chromium } from 'playwright';
import { execSync } from 'child_process';
import { mkdirSync, rmSync, writeFileSync } from 'fs';

const fps = 12;
const dur = 1.5;
const totalFrames = fps * dur;
const dir = '/tmp/yinyang-frames';

const html = `<!DOCTYPE html>
<html><body style="margin:0;display:flex;align-items:center;justify-content:center;height:100vh">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="280" height="280">
  <defs>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity="0.3"/>
    </filter>
  </defs>
  <g id="g" filter="url(#shadow)">
    <circle cx="50" cy="50" r="46" fill="#1A1A1A"/>
    <path d="M 50 4 A 46 46 0 0 1 50 96 Z" fill="#FDFDFD"/>
    <circle cx="50" cy="73" r="23" fill="#FDFDFD"/>
    <circle cx="50" cy="27" r="23" fill="#1A1A1A"/>
    <circle cx="50" cy="73" r="7" fill="#1A1A1A"/>
    <circle cx="50" cy="27" r="7" fill="#FDFDFD"/>
    <circle cx="50" cy="50" r="46" fill="none" stroke="#E0E0E0" stroke-width="0.5" opacity="0.5"/>
  </g>
</svg>
</body></html>`;

writeFileSync('/tmp/yinyang.html', html);
mkdirSync(dir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 300, height: 300 } });
await page.goto('file:///tmp/yinyang.html');

await page.evaluate((d) => {
  const g = document.getElementById('g');
  const anim = g.animate(
    [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
    { duration: d * 1000, iterations: Infinity, easing: 'linear' }
  );
  g.style.transformOrigin = '50px 50px';
  window.__anim = anim;
}, dur);

for (let i = 0; i < totalFrames; i++) {
  const time = (i / totalFrames) * dur * 1000;
  await page.evaluate((t) => {
    window.__anim.pause();
    window.__anim.currentTime = t;
  }, time);
  await page.screenshot({ path: `${dir}/frame${String(i).padStart(3, '0')}.png`, omitBackground: true });
}

await browser.close();

execSync(
  `ffmpeg -y -framerate ${fps} -i ${dir}/frame%03d.png -filter_complex "[0:v]crop=258:258:21:21,split[s0][s1];[s0]palettegen=stats_mode=single[p];[s1][p]paletteuse=new=1" -loop 0 docs/yin-yang-loader.gif`,
  { stdio: 'inherit' }
);
rmSync(dir, { recursive: true, force: true });
console.log('GIF created: docs/yin-yang-loader.gif');
