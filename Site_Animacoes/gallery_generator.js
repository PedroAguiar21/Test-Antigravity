const galleryContainer = document.getElementById('gallery-100');
galleryContainer.innerHTML = ''; // Clear previous items

// --- Utility Functions ---
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min, max) => (Math.random() * (max - min) + min).toFixed(2);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const colors = [
  '#8b5cf6', '#06b6d4', '#f43f5e', '#10b981', '#f59e0b',
  '#3b82f6', '#ec4899', '#6366f1', '#14b8a6', '#d946ef'
];

// --- Animation Primitives ---
// We will mix and match these to create unique combinations
const transforms = [
  { name: 'Rotate', val: (v) => `rotate(${v}deg)`, range: [10, 360] },
  { name: 'Scale', val: (v) => `scale(${v})`, range: [0.5, 1.5] },
  { name: 'MoveX', val: (v) => `translateX(${v}px)`, range: [-50, 50] },
  { name: 'MoveY', val: (v) => `translateY(${v}px)`, range: [-30, 30] },
  { name: 'Skew', val: (v) => `skew(${v}deg)`, range: [-20, 20] }
];

const effects = [
  { name: 'Fade', prop: 'opacity', val: (v) => v, range: [0.2, 0.8] },
  { name: 'Blur', prop: 'filter', val: (v) => `blur(${v}px)`, range: [1, 5] },
  { name: 'Radius', prop: 'border-radius', val: (v) => `${v}%`, range: [0, 50] },
  { name: 'Shadow', prop: 'box-shadow', val: (c) => `0 0 20px ${c}`, isColor: true }
];

// --- Generator Logic ---
const generatedSignatures = new Set();

for (let i = 1; i <= 100; i++) {
  let unique = false;
  let animData = {};
  let attempts = 0;

  // Try to generate a unique combination
  while (!unique && attempts < 50) {
    attempts++;

    const type = pick(['hover', 'loop']);
    const shape = pick(['square', 'circle', 'pill', 'text']);
    const color = pick(colors);

    // Pick 1 or 2 transforms
    const t1 = pick(transforms);
    const t2 = Math.random() > 0.5 ? pick(transforms) : null;

    // Pick 0 or 1 effect
    const eff = Math.random() > 0.7 ? pick(effects) : null;

    const signature = `${type}-${shape}-${t1.name}-${t2 ? t2.name : ''}-${eff ? eff.name : ''}`;

    if (!generatedSignatures.has(signature)) {
      generatedSignatures.add(signature);
      unique = true;

      // Build the CSS
      const duration = randomFloat(0.5, 3);
      const t1Val = t1.val(randomInt(...t1.range));
      const t2Val = t2 ? t2.val(randomInt(...t2.range)) : '';
      const effVal = eff ? (eff.isColor ? eff.val(color) : eff.val(randomInt(...eff.range))) : '';

      let css = '';
      let html = '';
      let title = '';
      let desc = '';

      const className = `anim-${i}`;

      // HTML Shape
      if (shape === 'text') {
        html = `<span class="${className}">Text</span>`;
      } else {
        html = `<div class="${className}"></div>`;
      }

      // Base Styles
      let baseStyle = `.${className} {
  display: inline-block;
  ${shape === 'text' ? 'font-size: 1.5rem; font-weight: bold; color: white;' : `width: 50px; height: 50px; background: ${color};`}
  ${shape === 'circle' ? 'border-radius: 50%;' : ''}
  ${shape === 'pill' ? 'border-radius: 999px; width: 80px;' : ''}
  transition: all 0.3s ease;
}`;

      // Animation Logic
      if (type === 'hover') {
        title = `Hover ${t1.name}${t2 ? ' + ' + t2.name : ''}`;
        desc = `Interação ao passar o mouse.`;

        let transformStr = t1Val + (t2 ? ' ' + t2Val : '');
        let effectStr = eff ? `${eff.prop}: ${effVal};` : '';

        css = `${baseStyle}
.${className}:hover {
  transform: ${transformStr};
  ${effectStr}
}`;
      } else {
        title = `Infinite ${t1.name}${t2 ? ' + ' + t2.name : ''}`;
        desc = `Loop contínuo de ${duration}s.`;

        const kfName = `kf-${i}`;
        let transformStr = t1Val + (t2 ? ' ' + t2Val : '');
        let effectStr = eff ? `${eff.prop}: ${effVal};` : '';

        css = `${baseStyle}
.${className} {
  animation: ${kfName} ${duration}s infinite alternate ease-in-out;
}
@keyframes ${kfName} {
  to {
    transform: ${transformStr};
    ${effectStr}
  }
}`;
      }

      animData = { title, desc, html, css };
    }
  }

  // Fallback if unique generation fails (rare)
  if (!animData.css) {
    animData = {
      title: `Generic #${i}`,
      desc: 'Fallback animation',
      html: `<div class="anim-${i}"></div>`,
      css: `.anim-${i} { width: 50px; height: 50px; background: red; }`
    };
  }

  // Create Card
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
        <div class="card-header">
            <h2>${i < 10 ? '0' + i : i}. ${animData.title}</h2>
            <p>${animData.desc}</p>
        </div>
        <div class="preview-area">
            ${animData.html}
        </div>
        <div class="code-area">
            <div class="code-header">
                <span>CSS</span>
                <button class="copy-btn" onclick="copyToClipboard(this)">Copiar</button>
            </div>
            <pre><code>${animData.css}</code></pre>
        </div>
    `;
  galleryContainer.appendChild(card);

  // Inject CSS
  const style = document.createElement('style');
  style.textContent = animData.css;
  document.head.appendChild(style);
}
