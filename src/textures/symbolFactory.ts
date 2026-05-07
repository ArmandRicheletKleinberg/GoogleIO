import * as THREE from 'three';
import { CABINET_COLORS, COLORS_GOOGLE } from '../state/designTokens';

export function createSymbolAtlas(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  const size = 256;
  const numSlots = 11;
  canvas.width = size;
  canvas.height = size * numSlots;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const drawFoilPlate = (yOff: number) => {
    const margin = 8;
    const w = size - margin * 2;
    const h = size - margin * 2;
    const x = margin;
    const y = yOff + margin;
    
    const cx = x + w/2;
    const cy = y + h/2;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, w/2);
    grad.addColorStop(0, CABINET_COLORS.goldMid);
    grad.addColorStop(1, CABINET_COLORS.goldDeep);
    
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 24);
    ctx.fill();
    
    ctx.lineWidth = 4;
    ctx.strokeStyle = CABINET_COLORS.goldHighlight;
    ctx.stroke();
  };

  const cx = size / 2;
  const scale = 0.7; // size of icon within slot

  // Helpers
  const fillPath = (yOff: number, path: Path2D, fillStyle: string | CanvasGradient) => {
    ctx.save();
    ctx.translate(cx, yOff + size/2);
    ctx.scale(scale, scale);
    ctx.fillStyle = fillStyle;
    ctx.fill(path);
    ctx.restore();
  };

  const drawGemini = (yOff: number) => {
    // 0: Gemini
    const s = size/2 * 0.8;
    const path = new Path2D();
    path.moveTo(0, -s);
    path.quadraticCurveTo(s*0.1, -s*0.1, s, 0);
    path.quadraticCurveTo(s*0.1, s*0.1, 0, s);
    path.quadraticCurveTo(-s*0.1, s*0.1, -s, 0);
    path.quadraticCurveTo(-s*0.1, -s*0.1, 0, -s);
    
    ctx.save();
    ctx.translate(cx, yOff + size/2);
    ctx.scale(scale, scale);
    const grad = ctx.createLinearGradient(-s, -s, s, s);
    grad.addColorStop(0, '#4285F4');
    grad.addColorStop(0.5, '#9b72cb');
    grad.addColorStop(1, '#ec4899');
    ctx.fillStyle = grad;
    ctx.fill(path);
    // highlight lobe
    ctx.beginPath();
    ctx.arc(-s*0.2, -s*0.2, s*0.2, 0, Math.PI*2);
    const hg = ctx.createRadialGradient(-s*0.2, -s*0.2, 0, -s*0.2, -s*0.2, s*0.2);
    hg.addColorStop(0, 'rgba(255,255,255,0.8)');
    hg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hg;
    ctx.fill();
    ctx.restore();
  };

  const drawGoogleG = (yOff: number) => {
    // 1: Google G
    const r = size * 0.35;
    ctx.save();
    ctx.translate(cx, yOff + size/2);
    ctx.scale(scale, scale);
    // Rough shape mimicking G
    ctx.lineWidth = size * 0.15;
    
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI*0.1, Math.PI*1.5, true);
    ctx.strokeStyle = COLORS_GOOGLE.red;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI*1.5, Math.PI*1.9, false);
    ctx.strokeStyle = COLORS_GOOGLE.yellow;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI*0.6, Math.PI*0.1, true);
    ctx.strokeStyle = COLORS_GOOGLE.green;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.lineTo(0, 0);
    ctx.strokeStyle = COLORS_GOOGLE.blue;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI*2, Math.PI*0.6, true);
    ctx.strokeStyle = COLORS_GOOGLE.blue;
    ctx.stroke();
    
    ctx.restore();
  };

  const drawGmail = (yOff: number) => {
    ctx.save();
    ctx.translate(cx, yOff + size/2);
    ctx.scale(scale, scale);
    const w = size * 0.7;
    const h = size * 0.5;
    ctx.fillStyle = '#fff';
    ctx.fillRect(-w/2, -h/2, w, h);
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 4;
    ctx.strokeRect(-w/2, -h/2, w, h);

    // M fold
    ctx.beginPath();
    ctx.moveTo(-w/2, -h/2);
    ctx.lineTo(0, 0);
    ctx.lineTo(w/2, -h/2);
    ctx.fillStyle = COLORS_GOOGLE.red;
    ctx.fill();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(-w/2, h/2);
    ctx.lineTo(0, 0);
    ctx.lineTo(w/2, h/2);
    ctx.stroke();
    
    ctx.restore();
  };

  const drawSearch = (yOff: number) => {
    ctx.save();
    ctx.translate(cx, yOff + size/2);
    ctx.scale(scale, scale);
    
    const r = size * 0.25;
    ctx.beginPath();
    ctx.arc(-r*0.3, -r*0.3, r, 0, Math.PI*2);
    const g = ctx.createRadialGradient(-r*0.3, -r*0.3, 0, -r*0.3, -r*0.3, r);
    g.addColorStop(0, '#eaf2fd');
    g.addColorStop(1, '#c2dbf8');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 16;
    ctx.strokeStyle = COLORS_GOOGLE.blue;
    ctx.stroke();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#fff';
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(-r*0.3 + Math.cos(Math.PI/4)*r, -r*0.3 + Math.sin(Math.PI/4)*r);
    ctx.lineTo(-r*0.3 + Math.cos(Math.PI/4)*r*2.2, -r*0.3 + Math.sin(Math.PI/4)*r*2.2);
    ctx.lineWidth = 24;
    ctx.strokeStyle = COLORS_GOOGLE.blue;
    ctx.lineCap = 'round';
    ctx.stroke();
    
    ctx.restore();
  };

  const drawMaps = (yOff: number) => {
    ctx.save();
    ctx.translate(cx, yOff + size/2);
    ctx.scale(scale, scale);
    
    const s = size * 0.25;
    ctx.beginPath();
    ctx.arc(0, -s*0.5, s, Math.PI, 0);
    ctx.bezierCurveTo(s, s*0.5, 0, s*1.5, 0, s*1.5);
    ctx.bezierCurveTo(0, s*1.5, -s, s*0.5, -s, -s*0.5);
    ctx.fillStyle = COLORS_GOOGLE.red;
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 10;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    
    ctx.beginPath();
    ctx.arc(0, -s*0.5, s*0.3, 0, Math.PI*2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    
    ctx.restore();
  };

  const drawChrome = (yOff: number) => {
    ctx.save();
    ctx.translate(cx, yOff + size/2);
    ctx.scale(scale, scale);
    
    const r = size * 0.35;
    // red top
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI + Math.PI/3, 0);
    ctx.lineTo(r*0.3, 0);
    ctx.fillStyle = COLORS_GOOGLE.red;
    ctx.fill();
    // green bottom right
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI*0.66);
    ctx.lineTo(0, r*0.3);
    ctx.fillStyle = COLORS_GOOGLE.green;
    ctx.fill();
    // yellow bottom left
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI*0.66, Math.PI + Math.PI/3);
    ctx.lineTo(-r*0.3, r*0.2);
    ctx.fillStyle = COLORS_GOOGLE.yellow;
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(0, 0, r*0.4, 0, Math.PI*2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, r*0.33, 0, Math.PI*2);
    ctx.fillStyle = COLORS_GOOGLE.blue;
    ctx.fill();
    
    ctx.restore();
  };

  const drawDrive = (yOff: number) => {
    ctx.save();
    ctx.translate(cx, yOff + size/2);
    ctx.scale(scale, scale);
    
    const s = size * 0.4;
    const h = s * Math.cos(Math.PI/6);
    
    ctx.fillStyle = COLORS_GOOGLE.yellow;
    ctx.beginPath();
    ctx.moveTo(0, -h);
    ctx.lineTo(s*0.8, -h);
    ctx.lineTo(-s*0.2, h);
    ctx.lineTo(-s, h);
    ctx.fill();

    ctx.fillStyle = COLORS_GOOGLE.blue;
    ctx.beginPath();
    ctx.moveTo(-s, h);
    ctx.lineTo(-s*0.2, h);
    ctx.lineTo(-s*0.7, 0);
    ctx.lineTo(-s*1.2, 0);
    ctx.fill();
    
    ctx.fillStyle = COLORS_GOOGLE.green;
    ctx.beginPath();
    ctx.moveTo(s*0.8, -h);
    ctx.lineTo(s*1.2, 0);
    ctx.lineTo(s*0.2, h*2);
    ctx.lineTo(-s*0.2, h);
    ctx.fill();

    ctx.restore();
  };

  const drawYouTube = (yOff: number) => {
    ctx.save();
    ctx.translate(cx, yOff + size/2);
    ctx.scale(scale, scale);
    
    const w = size * 0.8;
    const h = size * 0.55;
    ctx.fillStyle = COLORS_GOOGLE.red;
    ctx.beginPath();
    ctx.roundRect(-w/2, -h/2, w, h, size*0.1);
    ctx.fill();
    
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(-w*0.1, -h*0.2);
    ctx.lineTo(w*0.2, 0);
    ctx.lineTo(-w*0.1, h*0.2);
    ctx.fill();
    
    ctx.restore();
  };

  const drawPhotos = (yOff: number) => {
    ctx.save();
    ctx.translate(cx, yOff + size/2);
    ctx.scale(scale, scale);
    
    const s = size * 0.3;
    const drawPetal = (color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, -s/2, s/2, Math.PI, 0);
      ctx.arc(s/2, 0, s/2, -Math.PI/2, Math.PI/2);
      ctx.arc(0, s/2, s/2, 0, Math.PI);
      ctx.arc(-s/2, 0, s/2, Math.PI/2, -Math.PI/2);
      // Simplify to teardrops
      ctx.fill();
    };

    ctx.fillStyle = COLORS_GOOGLE.red;
    ctx.beginPath(); ctx.arc(0, -s*0.6, s*0.6, Math.PI, 0); ctx.lineTo(0,0); ctx.fill();
    ctx.fillStyle = COLORS_GOOGLE.blue;
    ctx.beginPath(); ctx.arc(s*0.6, 0, s*0.6, -Math.PI/2, Math.PI/2); ctx.lineTo(0,0); ctx.fill();
    ctx.fillStyle = COLORS_GOOGLE.green;
    ctx.beginPath(); ctx.arc(-s*0.6, 0, s*0.6, Math.PI/2, -Math.PI/2); ctx.lineTo(0,0); ctx.fill();
    ctx.fillStyle = COLORS_GOOGLE.yellow;
    ctx.beginPath(); ctx.arc(0, s*0.6, s*0.6, 0, Math.PI); ctx.lineTo(0,0); ctx.fill();
    
    ctx.beginPath();
    ctx.arc(0,0, s*0.2, 0, Math.PI*2);
    ctx.fillStyle = '#fff';
    ctx.fill();

    ctx.restore();
  };

  const drawAIStudio = (yOff: number) => {
    ctx.save();
    ctx.translate(cx, yOff + size/2);
    ctx.scale(scale, scale);
    
    // Draw { } and a sparkle inside
    ctx.font = `bold ${size*0.6}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = COLORS_GOOGLE.blue;
    ctx.fillText('{ }', 0, 0);

    // Inner sparkle
    const s = size * 0.15;
    const path = new Path2D();
    path.moveTo(0, -s);
    path.quadraticCurveTo(s*0.1, -s*0.1, s, 0);
    path.quadraticCurveTo(s*0.1, s*0.1, 0, s);
    path.quadraticCurveTo(-s*0.1, s*0.1, -s, 0);
    path.quadraticCurveTo(-s*0.1, -s*0.1, 0, -s);
    ctx.fillStyle = COLORS_GOOGLE.red;
    ctx.fill(path);

    ctx.restore();
  };

  const drawIO = (yOff: number) => {
    ctx.save();
    ctx.translate(cx, yOff + size/2);
    ctx.scale(scale, scale);
    
    ctx.font = `bold ${size*0.7}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // I/O text
    ctx.fillStyle = COLORS_GOOGLE.blue;
    ctx.fillText('I', -size*0.25, 0);
    ctx.fillStyle = COLORS_GOOGLE.yellow;
    ctx.fillText('/', 0, 0);
    ctx.fillStyle = COLORS_GOOGLE.green;
    ctx.fillText('O', size*0.25, 0);
    
    ctx.restore();
  };

  const drawDigit = (yOff: number, text: string) => {
    ctx.save();
    ctx.translate(cx, yOff + size/2 + size*0.05); // slightly lower baseline
    ctx.scale(scale, scale);

    ctx.font = `bold ${size*0.7}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    ctx.lineWidth = size*0.06;
    ctx.strokeStyle = CABINET_COLORS.goldRecess;
    ctx.lineJoin = 'round';
    
    // Shadow
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = size*0.05;
    ctx.shadowOffsetY = size*0.03;
    ctx.strokeText(text, 0, 0);
    ctx.shadowColor = 'transparent';
    
    // Inner grad
    const grad = ctx.createLinearGradient(-size*0.2, -size*0.3, size*0.2, size*0.3);
    grad.addColorStop(0, '#fff4ca');
    grad.addColorStop(0.5, CABINET_COLORS.goldHighlight);
    grad.addColorStop(1, CABINET_COLORS.goldMid);
    
    ctx.fillStyle = grad;
    ctx.fillText(text, 0, 0);

    ctx.restore();
  };

  for(let i=0; i<numSlots; i++) drawFoilPlate(i * size);

  drawGemini(0 * size);
  drawSearch(1 * size);
  drawAIStudio(2 * size);
  drawIO(3 * size);
  // Keep others for visual variety during spin
  drawMaps(4 * size);
  drawChrome(5 * size);
  drawDrive(6 * size);
  drawYouTube(7 * size);
  drawPhotos(8 * size);
  
  drawDigit(9 * size, '9');
  drawDigit(10 * size, '10');

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 1);
  // Optional mipmaps for crispness
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  return texture;
}
