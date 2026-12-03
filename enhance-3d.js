const fs = require('fs');
const path = require('path');

const projectRoot = __dirname;

/**
 * Corporate Visual Polish Pass
 * Keeps transitions subtle and professional without floating 3D overlays or tilt animations.
 * Preserves existing files and core functionality.
 */
const pages = [
  'index.html',
  'supermart.html',
  'financial-services.html',
  'suppliers.html',
  'stores.html',
  'about-us.html',
  'privacy-policy.html'
];

pages.forEach((f) => {
  const p = path.join(projectRoot, f);
  if (!fs.existsSync(p)) return;
  let html = fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');

  // Ensure major card containers use subtle corporate border & calm hover transitions
  html = html.replace(
    /hover:shadow-xl transition-all duration-300/g,
    'hover:border-[#244C3A]/30 hover:shadow-md transition-all duration-200'
  );
  html = html.replace(
    /hover:shadow-md transition-shadow/g,
    'hover:border-[#244C3A]/30 hover:shadow-md transition-all duration-200'
  );
  html = html.replace(
    /hover:-translate-y-1 transition-transform/g,
    'hover:border-[#244C3A]/30 transition-colors duration-200'
  );

  // Clean up suppliers SVG route colors to Botanical Green & Champagne Gold
  if (f === 'suppliers.html') {
    html = html.replace(/class="w-full h-20 text-primary-container"/g, 'class="w-full h-20 text-[#244C3A]"');
    html = html.replace(/class="fill-primary-container ring-4 ring-primary-fixed"/g, 'class="fill-[#C5A66A]"');
  }

  fs.writeFileSync(p, html, 'utf8');
  console.log(`Applied subtle corporate polish to ${f}.`);
});
