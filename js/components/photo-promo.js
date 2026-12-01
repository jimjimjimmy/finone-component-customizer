import { section, layout, eyebrow, img, cta, cx } from '../lib.js';

/* Photo Promo (Figma library set 54:302; centred style from Hero/Marquee 143:21150; card style from D Home v04 375:30777).
   style 'centred'|'split'|'fade'|'fadeLight'|'card'; height '720'|'600' (a minimum: longer copy grows the block);
   photoSide 'left'|'right' (split: where the photo sits; fade, fade light and card: where the subject sits, copy goes opposite);
   focal: CSS object-position for the crop. Overlay styles keep the copy in the bottom half. */
const STYLES = { centred: 'centred', split: 'split', fade: 'fade', fadeLight: 'fadelight', card: 'card' };
export function photoPromo(p = {}) {
  const { style = 'split', height = '720', photoSide = 'left', focal = '50% 30%', image, eyebrow: e, title, body, buttons = [] } = p;
  const s = STYLES[style] ?? 'split', h = String(height) === '600' ? '600' : '720', side = photoSide === 'right' ? 'right' : 'left';
  return section({ spacing: false },
    layout(cx('pp', `pp-${s}`, `pp-h${h}`, `pp-photo-${side}`), { spacing: false, style: `--pp-focal:${focal}` },
      `<div class="pp-frame"><div class="pp-photo">${img(image)}</div><div class="pp-copy"><div class="pp-text">${e ? eyebrow(e) : ''}<h2>${title ?? ''}</h2>${body ? `<p>${body}</p>` : ''}</div>${cta(buttons)}</div></div>`));
}
