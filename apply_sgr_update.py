from pathlib import Path
import re
import shutil
from datetime import datetime

ROOT = Path(__file__).resolve().parent
INDEX = ROOT / "index.html"
CSS = ROOT / "style.css"
JS = ROOT / "script.js"
SVG = ROOT / "assert" / "Vector 1.svg"
PORTRAIT = ROOT / "assert" / "frame.png"

required = [INDEX, CSS, JS, SVG, PORTRAIT]
missing = [str(p.relative_to(ROOT)) for p in required if not p.exists()]
if missing:
    raise SystemExit("Missing required file(s): " + ", ".join(missing))

index = INDEX.read_text(encoding="utf-8")
css = CSS.read_text(encoding="utf-8")
js = JS.read_text(encoding="utf-8")
svg = SVG.read_text(encoding="utf-8")

match = re.search(r'<path\b[^>]*\bd="([^"]+)"', svg, flags=re.S)
if not match:
    raise SystemExit("Could not find the signature path in assert/Vector 1.svg")

path_data = match.group(1).strip()
subpaths = [part.strip() for part in re.split(r'(?=M)', path_data) if part.strip()]
if not subpaths or not subpaths[0].startswith("M"):
    raise SystemExit("Signature path could not be split into drawing strokes.")

signature_html = (
    '<div class="hero-signature" aria-label="கையொப்பம்">\\n'
    '  <svg class="signature-svg" viewBox="0 0 941 219" role="img" aria-label="கையொப்பம்" xmlns="http://www.w3.org/2000/svg">\\n'
    + "\\n".join(
        f'    <path class="signature-stroke" data-stroke="{i}" d="{d}"/>'
        for i, d in enumerate(subpaths)
    )
    + '\\n  </svg>\\n</div>'
)

old_headline = '<h1>மக்களோடு<br><em>மக்களுக்காக.</em></h1>'
if old_headline not in index:
    raise SystemExit("Expected hero headline was not found. No files were changed.")

updated_index = index.replace(old_headline, signature_html, 1)
updated_index = updated_index.replace(
    'src="https://www.arulramadas.com/img/5years.png"',
    'src="assert/frame.png"',
    1
)

theme_css = r'''

/* SGR warm yellow-orange and deep-red theme */
:root {
  --sgr-cream: #fff8e9;
  --sgr-paper: #fffdf7;
  --sgr-yellow: #f5c542;
  --sgr-orange: #e89a22;
  --sgr-red: #7b1e1e;
  --sgr-deep: #451315;
  --sgr-ink: #321b18;
  --sgr-muted: #806c5e;
}
body { background: var(--sgr-cream); color: var(--sgr-ink); }
.topline { background: var(--sgr-deep); color: #ffedc0; }
.header { background: var(--sgr-cream); border-bottom-color: #ead9b8; }
.brand-mark, .hero-stamp { background: var(--sgr-yellow); color: var(--sgr-deep); }
.nav a:hover, .hero h1 em, .intro h2 span, .section-heading h2 span,
.contact h2 span { color: var(--sgr-orange); }
.nav-cta, .btn-primary { background: var(--sgr-red); color: #fffaf0 !important; }
.btn-primary span, .scroll-note b, .text-link span, .back-top { color: var(--sgr-yellow); }
.dot { background: var(--sgr-orange); }
.hero { background: linear-gradient(115deg, #fff9e9 0%, #f7e7bd 100%); }
.hero:before { border-color: #e8c96e; }
.eyebrow, .section-kicker { color: #8a5a2a; }
.hero-copy, .intro-content p, .section-heading>p { color: var(--sgr-muted); }
.meta-line { background: var(--sgr-orange); }
.btn-ghost { border-color: #dfc58f; color: var(--sgr-deep); }
.visual-frame { border-color: #e2bd63; }
.visual-label { background: #fffaf0; color: var(--sgr-deep); }
.visual-label small, .visual-label span { color: #9a7652; }
.intro, .updates, .role-card { background: var(--sgr-paper); }
.roles { background: #fff3d8; }
.role-card { border-color: #f0dfbd; }
.role-card.featured { background: var(--sgr-red); color: #fff8e8; }
.featured p { color: #f0d9bd; }
.role-icon, .card-arrow { color: var(--sgr-orange); }
.quote-band { background: var(--sgr-yellow); color: var(--sgr-deep); }
.update-symbol { background: #fff0c4; color: var(--sgr-red); }
.updates-placeholder { border-color: #ead7b0; }
.contact { background: var(--sgr-deep); color: #fff8e8; }
.contact .section-kicker { color: var(--sgr-yellow); }
.contact-copy p { color: #e9cdbd; }
.contact-details a { border-bottom-color: #77403a; }
.contact-details small { color: #e3bba2; }
.contact-details a>span { color: var(--sgr-yellow); }
.footer { background: #321012; color: #fff0d2; }
.footer>span, .footer-brand small { color: #d7b99c; }
.footer-brand strong { color: #fff8e8; }

/* Inline SVG signature replaces the left hero headline */
.hero-signature { width: min(100%, 720px); margin: 24px 0 18px; }
.signature-svg { display: block; width: 100%; height: auto; overflow: visible; }
.signature-stroke {
  fill: none;
  stroke: var(--sgr-red);
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
@media (max-width: 650px) {
  .hero-signature { width: 100%; max-width: 100%; margin: 18px 0 14px; }
}
@media (prefers-reduced-motion: reduce) {
  .signature-stroke { stroke-dasharray: none !important; stroke-dashoffset: 0 !important; }
}
'''

animation_js = r'''

// Draw the SVG signature path-by-path, with a small overlap for natural flow.
(() => {
  const strokes = [...document.querySelectorAll('.signature-stroke')];
  if (!strokes.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let startAt = 120;

  strokes.forEach((path) => {
    const length = path.getTotalLength();

    if (reducedMotion) {
      path.style.strokeDasharray = 'none';
      path.style.strokeDashoffset = 0;
      return;
    }

    const duration = Math.max(220, Math.min(1400, length * 3.4));
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;

    path.animate(
      [{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
      { duration, delay: startAt, easing: 'linear', fill: 'forwards' }
    );

    startAt += Math.max(85, duration * 0.62);
  });
})();
'''

stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
for file in [INDEX, CSS, JS]:
    shutil.copy2(file, file.with_suffix(file.suffix + f".backup-{stamp}"))

INDEX.write_text(updated_index, encoding="utf-8")
CSS.write_text(css + theme_css, encoding="utf-8")
JS.write_text(js + animation_js, encoding="utf-8")

print("SGR website update applied successfully.")
print(f"Signature strokes: {len(subpaths)}")
print("Hero image: assert/frame.png")
print("Theme: warm yellow / orange / deep red")
print("Responsive breakpoints preserved.")
print("Backups created beside index.html, style.css and script.js.")
print("\\nNext commands:")
print("  git diff")
print('  git add index.html style.css script.js')
print('  git commit -m "Apply SGR signature animation and warm theme"')
print("  git push origin main")
