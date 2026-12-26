// Builds the website into dist-web: upload that folder to any static host. Also writes a one-file copy.
import { execSync } from 'node:child_process';
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
const root = 'dist-web';
execSync(`npx expo export -p web --output-dir ${root}`, { stdio: 'inherit' });
const desc = 'Free three-minute lessons, games and a practice market that teach teens how to earn, save and invest.';
let html = readFileSync(`${root}/index.html`, 'utf8');
html = html.replace('</head>', `<meta name="description" content="${desc}"><meta property="og:title" content="Voltfolio: money skills for teens"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta name="theme-color" content="#07181C"><link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/icon.png"><style>body{background:#07181C}</style></head>`);
writeFileSync(`${root}/index.html`, html);
writeFileSync(`${root}/404.html`, html); // GitHub Pages and others: keeps deep links working
writeFileSync(`${root}/_redirects`, '/* /index.html 200\n'); // Netlify and Cloudflare Pages
copyFileSync('assets/icon.png', `${root}/icon.png`);
writeFileSync(`${root}/manifest.webmanifest`, JSON.stringify({ name: 'Voltfolio', short_name: 'Voltfolio', description: desc, start_url: '/', display: 'standalone', background_color: '#07181C', theme_color: '#07181C', icons: [{ src: '/icon.png', sizes: '1024x1024', type: 'image/png' }] }));
