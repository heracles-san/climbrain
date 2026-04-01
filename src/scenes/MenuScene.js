// MenuScene.js — Sélection du personnage + démarrage de la partie

import PETER   from '../player/characters/Peter.js';
import ARNOLD  from '../player/characters/Arnold.js';
import JENNY   from '../player/characters/Jenny.js';
import GABRIEL from '../player/characters/Gabriel.js';

const CHARACTERS   = [PETER, JENNY, GABRIEL, ARNOLD];
const CARD_W       = 490;
const CARD_H       = 540;
const CARD_COLS    = 2;
const CARD_ROWS    = 2;

// Positions des 4 cartes dans la grille 2×2
const CARD_POSITIONS = [
  { x: 30,  y: 360 }, // Peter
  { x: 560, y: 360 }, // Arnold
  { x: 30,  y: 920 }, // Jenny
  { x: 560, y: 920 }, // Gabriel
];

export class MenuScene {
  #ctx;
  #bus;
  #sm;
  #canvas;
  #selectedIndex = 0;
  #time          = 0;
  #onKeyDown;
  #onMouseMove;
  #onMouseClick;

  constructor(ctx, bus, sm, canvas) {
    this.#ctx    = ctx;
    this.#bus    = bus;
    this.#sm     = sm;
    this.#canvas = canvas;
  }

  enter() {
    this.#selectedIndex = 0;
    this.#time          = 0;
    this.#onKeyDown    = (e) => this.#handleKey(e);
    this.#onMouseMove  = (e) => this.#handleMouseMove(e);
    this.#onMouseClick = (e) => this.#handleMouseClick(e);
    window.addEventListener('keydown', this.#onKeyDown);
    this.#canvas.addEventListener('mousemove', this.#onMouseMove);
    this.#canvas.addEventListener('click',     this.#onMouseClick);
  }

  exit() {
    window.removeEventListener('keydown', this.#onKeyDown);
    this.#canvas.removeEventListener('mousemove', this.#onMouseMove);
    this.#canvas.removeEventListener('click',     this.#onMouseClick);
    this.#canvas.style.cursor = 'default';
  }

  update(delta) {
    this.#time += delta;
  }

  render(ctx) {
    const W = 1080, H = 1920;

    // Fond
    ctx.fillStyle = '#05050F';
    ctx.fillRect(0, 0, W, H);

    this.#drawBgGrid(ctx, W, H);
    this.#drawTitle(ctx, W);

    CHARACTERS.forEach((char, i) => {
      const pos = CARD_POSITIONS[i];
      this.#drawCard(ctx, pos.x, pos.y, char, i === this.#selectedIndex);
    });

    this.#drawInstructions(ctx, W);
  }

  // ─── Fond ──────────────────────────────────────────────────

  #drawBgGrid(ctx, W, H) {
    ctx.save();
    ctx.strokeStyle = 'rgba(0,240,255,0.04)';
    ctx.lineWidth   = 1;
    for (let x = 0; x <= W; x += 80) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y <= H; y += 80) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    ctx.restore();
  }

  // ─── Titre ─────────────────────────────────────────────────

  #drawTitle(ctx, W) {
    const pulse = 0.75 + 0.25 * Math.sin(this.#time * 2.2);

    ctx.save();
    ctx.textAlign = 'center';

    // Label PEAK PORTAL
    ctx.font      = '700 28px Orbitron, monospace';
    ctx.fillStyle = `rgba(0,240,255,${(0.45 + 0.2 * pulse).toFixed(2)})`;
    ctx.fillText('PEAK PORTAL', W / 2, 112);

    // Titre principal CLIMBRAIN
    ctx.shadowColor = '#00F0FF';
    ctx.shadowBlur  = Math.round(28 * pulse);
    ctx.font        = '900 116px Orbitron, monospace';
    ctx.fillStyle   = '#FFFFFF';
    ctx.fillText('CLIMBRAIN', W / 2, 242);
    ctx.shadowBlur = 0;

    // Ligne séparatrice néon
    ctx.strokeStyle = '#00F0FF';
    ctx.lineWidth   = 2;
    ctx.shadowColor = '#00F0FF';
    ctx.shadowBlur  = 8;
    ctx.beginPath(); ctx.moveTo(80, 278); ctx.lineTo(1000, 278); ctx.stroke();
    ctx.shadowBlur = 0;

    // Sous-titre
    ctx.font      = '400 26px Orbitron, monospace';
    ctx.fillStyle = '#DCE8FF';
    ctx.fillText('CHOISISSEZ VOTRE CLIMBRAINER', W / 2, 332);

    ctx.restore();
  }

  // ─── Carte personnage ──────────────────────────────────────

  #drawCard(ctx, x, y, char, isSelected) {
    const { primary } = char.palette;
    const pulse = 0.6 + 0.4 * Math.sin(this.#time * 3.5);

    ctx.save();

    // Fond de carte
    ctx.fillStyle = '#0A0A1A';
    ctx.beginPath();
    ctx.roundRect(x, y, CARD_W, CARD_H, 14);
    ctx.fill();

    // Bordure
    if (isSelected) {
      ctx.shadowColor = primary;
      ctx.shadowBlur  = Math.round(24 * pulse);
      ctx.strokeStyle = primary;
      ctx.lineWidth   = 3;
    } else {
      ctx.strokeStyle = primary + '40';
      ctx.lineWidth   = 1.5;
    }
    ctx.beginPath();
    ctx.roundRect(x, y, CARD_W, CARD_H, 14);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Header dégradé
    const grad = ctx.createLinearGradient(x, y, x, y + 68);
    grad.addColorStop(0, isSelected ? primary : primary + '55');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, CARD_W, 68, [14, 14, 0, 0]);
    ctx.fill();

    // Nom du personnage
    ctx.textAlign = 'center';
    ctx.font      = `900 ${isSelected ? 40 : 36}px Orbitron, monospace`;
    ctx.fillStyle = isSelected ? '#05050F' : primary;
    if (isSelected) { ctx.shadowColor = '#fff'; ctx.shadowBlur = 4; }
    ctx.fillText(char.name.toUpperCase(), x + CARD_W / 2, y + 48);
    ctx.shadowBlur = 0;

    // Zone silhouette + circuit (clippée)
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 1, y + 68, CARD_W - 2, 325);
    ctx.clip();
    this.#drawCircuitBg(ctx, x + CARD_W / 2, y + 115, primary, isSelected);
    this.#drawSilhouette(ctx, x + CARD_W / 2, y + 248, char, isSelected);
    ctx.restore();

    // Rôle
    ctx.font      = '700 19px Orbitron, monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = primary;
    ctx.shadowColor = primary;
    ctx.shadowBlur  = isSelected ? 10 : 4;
    ctx.fillText(char.role.toUpperCase(), x + CARD_W / 2, y + 415);
    ctx.shadowBlur = 0;

    // Séparateur
    ctx.strokeStyle = primary + '40';
    ctx.lineWidth   = 1;
    ctx.beginPath();
    ctx.moveTo(x + 30, y + 430); ctx.lineTo(x + CARD_W - 30, y + 430);
    ctx.stroke();

    // Crédo
    ctx.font      = 'italic 15px Orbitron, monospace';
    ctx.fillStyle = 'rgba(220,232,255,0.6)';
    ctx.textAlign = 'center';
    this.#drawWrappedText(ctx, `"${char.credo}"`, x + CARD_W / 2, y + 452, CARD_W - 40, 20, 4);

    ctx.restore();
  }

  // Lignes de circuit imprimé en éventail derrière la silhouette
  #drawCircuitBg(ctx, cx, cy, color, isSelected) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle   = color;
    ctx.lineWidth   = 1.5;
    ctx.globalAlpha = isSelected ? 0.55 : 0.22;

    // 16 rayons répartis en demi-cercle supérieur + latéraux
    const rays = [
      [-155, 58, -1], [-135, 78, 1], [-115, 52, -1], [-95, 88, 1],
      [-75,  68, -1], [-50,  82, 1], [-28,  58, -1], [-8,  74, 1],
      [8,    64, -1], [28,   80, 1], [50,   58, -1], [75,  90, 1],
      [95,   68, -1], [115,  52, 1], [135,  80, -1], [155, 62, 1],
    ];

    for (const [angleDeg, len1, perpDir] of rays) {
      const rad  = (angleDeg * Math.PI) / 180;
      const mx   = cx + Math.cos(rad) * len1;
      const my   = cy + Math.sin(rad) * len1;
      const pRad = rad + perpDir * Math.PI / 2;
      const len2 = 18 + Math.abs(angleDeg % 28);
      const ex   = mx + Math.cos(pRad) * len2;
      const ey   = my + Math.sin(pRad) * len2;

      ctx.beginPath();
      ctx.moveTo(cx, cy); ctx.lineTo(mx, my); ctx.lineTo(ex, ey);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ex, ey, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Nœud central
    ctx.globalAlpha = isSelected ? 0.7 : 0.3;
    ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = isSelected ? 0.28 : 0.1;
    ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  // Silhouette stylisée — même base pour tous, trait distinctif par personnage
  #drawSilhouette(ctx, cx, cy, char, isSelected) {
    const { primary, secondary } = char.palette;

    ctx.save();
    ctx.globalAlpha = isSelected ? 1 : 0.75;

    if (isSelected) { ctx.shadowColor = primary; ctx.shadowBlur = 18; }

    ctx.fillStyle = primary;

    // Tête
    ctx.beginPath();
    ctx.ellipse(cx, cy - 62, 26, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // Torse
    ctx.beginPath();
    ctx.roundRect(cx - 30, cy - 28, 60, 82, 7);
    ctx.fill();

    // Bras gauche
    ctx.beginPath();
    ctx.roundRect(cx - 50, cy - 22, 18, 58, 6);
    ctx.fill();

    // Bras droit
    ctx.beginPath();
    ctx.roundRect(cx + 32, cy - 22, 18, 58, 6);
    ctx.fill();

    // Jambe gauche
    ctx.beginPath();
    ctx.roundRect(cx - 26, cy + 54, 20, 58, 5);
    ctx.fill();

    // Jambe droite
    ctx.beginPath();
    ctx.roundRect(cx + 6, cy + 54, 20, 58, 5);
    ctx.fill();

    // ─── Trait distinctif par personnage ─────────────────────
    const accentColor = (secondary === '#FFFFFF' || secondary === '#111111' || secondary === '#2A0A3A')
      ? '#FFFFFF'
      : secondary;

    ctx.fillStyle   = accentColor;
    ctx.strokeStyle = accentColor;
    ctx.shadowColor = accentColor;
    ctx.shadowBlur  = 10;

    switch (char.id) {
      case 'peter':
        // Lunettes de ski sur le front
        ctx.fillStyle = '#00C8FF';
        ctx.beginPath();
        ctx.roundRect(cx - 28, cy - 80, 56, 14, 4);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.ellipse(cx - 10, cy - 74, 8, 4, -0.3, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'arnold':
        // Lunettes (deux montures rectangulaires)
        ctx.fillStyle   = 'transparent';
        ctx.strokeStyle = '#44FF44';
        ctx.lineWidth   = 2.5;
        ctx.beginPath(); ctx.roundRect(cx - 25, cy - 71, 18, 13, 3); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(cx + 7,  cy - 71, 18, 13, 3); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 7, cy - 64); ctx.lineTo(cx + 7, cy - 64); ctx.stroke();
        // Logo AB sur le torse
        ctx.shadowBlur = 0;
        ctx.fillStyle  = '#44FF44';
        ctx.shadowColor = '#44FF44'; ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(cx, cy + 14, 15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#000';
        ctx.font      = 'bold 9px Orbitron, monospace';
        ctx.textAlign = 'center';
        ctx.shadowBlur = 0;
        ctx.fillText('AB', cx, cy + 18);
        break;

      case 'jenny':
        // Casquette holographique
        ctx.fillStyle   = '#FF2D55';
        ctx.shadowColor = '#FF2D55';
        ctx.beginPath();
        ctx.ellipse(cx, cy - 90, 30, 9, 0, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(cx + 8, cy - 100, 26, 8, 3);
        ctx.fill();
        break;

      case 'gabriel':
        // Mèches de cheveux en pics (style Tron)
        ctx.fillStyle   = '#B400FF';
        ctx.shadowColor = '#B400FF';
        const spikes = [[-20, -8], [-10, -14], [0, -17], [10, -14], [20, -9]];
        for (const [dx, dh] of spikes) {
          ctx.beginPath();
          ctx.moveTo(cx + dx - 5, cy - 90);
          ctx.lineTo(cx + dx,     cy - 90 + dh);
          ctx.lineTo(cx + dx + 5, cy - 90);
          ctx.closePath();
          ctx.fill();
        }
        // "GAB" néon sur le torse
        ctx.shadowBlur  = 14;
        ctx.font        = 'bold 14px Orbitron, monospace';
        ctx.fillStyle   = '#E8DDFF';
        ctx.textAlign   = 'center';
        ctx.fillText('GAB', cx, cy + 19);
        break;
    }

    ctx.shadowBlur = 0;
    ctx.restore();
  }

  // ─── Instructions ──────────────────────────────────────────

  #drawInstructions(ctx, W) {
    ctx.save();
    ctx.textAlign = 'center';

    ctx.font      = '400 21px Orbitron, monospace';
    ctx.fillStyle = 'rgba(220,232,255,0.38)';
    ctx.fillText('← ↑ → ↓  naviguer     •     ENTRÉE  choisir', W / 2, 1515);

    // Indicateur du personnage sélectionné
    const char = CHARACTERS[this.#selectedIndex];
    ctx.font        = '700 22px Orbitron, monospace';
    ctx.fillStyle   = char.palette.primary;
    ctx.shadowColor = char.palette.primary;
    ctx.shadowBlur  = 12;
    ctx.fillText(`▶  ${char.name.toUpperCase()}  ◀`, W / 2, 1572);
    ctx.shadowBlur = 0;

    ctx.restore();
  }

  // ─── Utilitaires ───────────────────────────────────────────

  #drawWrappedText(ctx, text, cx, y, maxWidth, lineHeight, maxLines) {
    const words = text.split(' ');
    let line  = '';
    let lines = 0;
    for (const word of words) {
      if (lines >= maxLines) break;
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, cx, y + lines * lineHeight);
        line = word;
        lines++;
      } else {
        line = test;
      }
    }
    if (lines < maxLines && line) {
      ctx.fillText(line, cx, y + lines * lineHeight);
    }
  }

  #logicalCoords(e) {
    const rect = this.#canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (1080 / rect.width),
      y: (e.clientY - rect.top)  * (1920 / rect.height),
    };
  }

  #cardIndexAt(lx, ly) {
    return CARD_POSITIONS.findIndex(
      ({ x, y }) => lx >= x && lx <= x + CARD_W && ly >= y && ly <= y + CARD_H
    );
  }

  // ─── Gestion des entrées ───────────────────────────────────

  #handleKey(e) {
    const row = Math.floor(this.#selectedIndex / CARD_COLS);
    const col = this.#selectedIndex % CARD_COLS;

    switch (e.key) {
      case 'ArrowLeft':
        this.#selectedIndex = row * CARD_COLS + ((col - 1 + CARD_COLS) % CARD_COLS);
        break;
      case 'ArrowRight':
        this.#selectedIndex = row * CARD_COLS + ((col + 1) % CARD_COLS);
        break;
      case 'ArrowUp':
        this.#selectedIndex = ((row - 1 + CARD_ROWS) % CARD_ROWS) * CARD_COLS + col;
        break;
      case 'ArrowDown':
        this.#selectedIndex = ((row + 1) % CARD_ROWS) * CARD_COLS + col;
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        this.#confirmSelection();
        break;
    }
  }

  #handleMouseMove(e) {
    const { x, y } = this.#logicalCoords(e);
    const idx = this.#cardIndexAt(x, y);
    if (idx !== -1) {
      this.#selectedIndex        = idx;
      this.#canvas.style.cursor  = 'pointer';
    } else {
      this.#canvas.style.cursor  = 'default';
    }
  }

  #handleMouseClick(e) {
    const { x, y } = this.#logicalCoords(e);
    const idx = this.#cardIndexAt(x, y);
    if (idx !== -1) {
      this.#selectedIndex = idx;
      this.#confirmSelection();
    }
  }

  #confirmSelection() {
    const char = CHARACTERS[this.#selectedIndex];
    this.#bus.emit('menu:characterSelected', char);
    this.#sm.transition('PLAYING');
  }
}
