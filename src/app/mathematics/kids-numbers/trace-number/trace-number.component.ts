import { Component, OnInit, OnDestroy } from '@angular/core';
import { Location } from '@angular/common';
import * as p5 from 'p5';

@Component({
  selector: 'app-trace-number',
  templateUrl: './trace-number.component.html',
  styleUrls: ['./trace-number.component.css']
})
export class TraceNumberComponent implements OnInit, OnDestroy {

  // ── p5 ───────────────────────────────────────────────
  canvas: any;
  pg: any;

  // ── Subjects (traceable shapes) ──────────────────────
  subjects = [
    { label: '🐟', name: 'Fish'  },
    { label: '⭐', name: 'Star'  },
    { label: '🏠', name: 'House' },
    { label: '🐱', name: 'Cat'   },
    { label: '🌞', name: 'Sun'   },
  ];
  activeSubject = 0;

  // ── UI ───────────────────────────────────────────────
  bgBubbles: any[] = [];

  activeBrush     = 3;   // default: blue
  brushPalette = [
    { label: '❤️',  hex: '#f03e3e' },
    { label: '🧡',  hex: '#f76707' },
    { label: '💛',  hex: '#f59f00' },
    { label: '💚',  hex: '#2f9e44' },
    { label: '💙',  hex: '#1c7ed6' },
    { label: '💜',  hex: '#7048e8' },
    { label: '🩷',  hex: '#e64980' },
    { label: '🩵',  hex: '#0ca678' },
    { label: '🤎',  hex: '#8b4513' },
    { label: '🖤',  hex: '#212529' },
    { label: '🩶',  hex: '#868e96' },
    { label: '🤍',  hex: '#ced4da' },
    { label: '🌸',  hex: '#fcc2d7' },
    { label: '🌊',  hex: '#74c0fc' },
    { label: '🌿',  hex: '#8ce99a' },
    { label: '🌙',  hex: '#e599f7' },
  ];

  brushSizes      = [4, 8, 14, 22, 32];
  activeBrushSize = 1;

  brushTypes = [
    { label: '✏️', id: 'pencil', tip: 'Pencil'  },
    { label: '🖊️', id: 'marker', tip: 'Marker'  },
    { label: '🖍️', id: 'crayon', tip: 'Crayon'  },
    { label: '🔲', id: 'eraser', tip: 'Eraser'  },
  ];
  activeBrushType = 0;

  brushOpacity    = 85;

  constructor(private location: Location) {}

  ngOnInit() {
    this.buildBubbles();
    // Delay so DOM layout is complete before p5 reads holder dimensions
    setTimeout(() => this.initCanvas(), 60);
  }

  ngOnDestroy() {
    if (this.canvas) { this.canvas.remove(); }
  }

  goBack() { this.location.back(); }

  buildBubbles() {
    const cols = ['#ffd6e0','#c3fae8','#d0ebff','#fff3bf','#e5dbff','#ffecd2'];
    this.bgBubbles = Array.from({ length: 12 }, () => ({
      left:     `${Math.random() * 95}%`,
      size:     `${40 + Math.random() * 60}px`,
      color:    cols[Math.floor(Math.random() * cols.length)],
      duration: `${5 + Math.random() * 7}s`,
      delay:    `${Math.random() * 5}s`,
    }));
  }

  // ── Colour helper ────────────────────────────────────
  private hexToRgb(hex: string): [number, number, number] {
    return [
      parseInt(hex.slice(1, 3), 16),
      parseInt(hex.slice(3, 5), 16),
      parseInt(hex.slice(5, 7), 16),
    ];
  }

  // ── Apply brush stroke ───────────────────────────────
  private applyBrush(s: any, x1: number, y1: number, x2: number, y2: number) {
    if (!this.pg) return;
    const type    = this.brushTypes[this.activeBrushType].id;
    const size    = this.brushSizes[this.activeBrushSize];
    const hex     = this.brushPalette[this.activeBrush].hex;
    const opacity = this.brushOpacity;
    const [r, g, b] = this.hexToRgb(hex);
    const alpha   = Math.round((opacity / 100) * 255);

    if (type === 'eraser') {
      // Use native canvas composite to truly erase paint without covering the guide
      this.pg.drawingContext.globalCompositeOperation = 'destination-out';
      this.pg.strokeWeight(size * 2.8);
      this.pg.stroke(0, 0, 0, 255);
      this.pg.noFill();
      this.pg.line(x1, y1, x2, y2);
      this.pg.drawingContext.globalCompositeOperation = 'source-over';
      return;
    }

    if (type === 'pencil') {
      this.pg.strokeWeight(size * 0.6);
      this.pg.stroke(r, g, b, alpha);
      this.pg.strokeCap(s.ROUND);
      this.pg.noFill();
      this.pg.line(x1, y1, x2, y2);

    } else if (type === 'marker') {
      const markerAlpha = Math.round(Math.min(opacity, 55) / 100 * 255);
      this.pg.strokeWeight(size * 1.8);
      this.pg.stroke(r, g, b, markerAlpha);
      this.pg.strokeCap(s.ROUND);
      this.pg.noFill();
      this.pg.line(x1, y1, x2, y2);

    } else if (type === 'crayon') {
      const crayonAlpha = Math.round(opacity * 0.5 / 100 * 255);
      const jitter = size * 0.45;
      for (let i = 0; i < 5; i++) {
        const ox = (Math.random() - 0.5) * jitter;
        const oy = (Math.random() - 0.5) * jitter;
        this.pg.strokeWeight(size * 0.3);
        this.pg.stroke(r, g, b, crayonAlpha);
        this.pg.noFill();
        this.pg.line(x1 + ox, y1 + oy, x2 + ox, y2 + oy);
      }
    }
  }

  // ── Draw the dashed guide shape ──────────────────────
  private drawGuide(s: any) {
    const cx = s.width  / 2;
    const cy = s.height / 2;
    // Use 85% of whichever dimension suits the shape better
    const sw = s.width  * 0.82;   // available width
    const sh = s.height * 0.75;   // available height

    s.push();
    s.noFill();
    s.drawingContext.setLineDash([14, 10]);

    switch (this.subjects[this.activeSubject].name) {
      case 'Fish':  this.drawFish(s, cx, cy, sw, sh);  break;
      case 'Star':  this.drawStar(s, cx, cy, sw, sh);  break;
      case 'House': this.drawHouse(s, cx, cy, sw, sh); break;
      case 'Cat':   this.drawCat(s, cx, cy, sw, sh);   break;
      case 'Sun':   this.drawSun(s, cx, cy, sw, sh);   break;
    }

    s.drawingContext.setLineDash([]);
    s.pop();
  }

  // ── Fish ─────────────────────────────────────────────
  private drawFish(s: any, cx: number, cy: number, sw: number, sh: number) {
    // Fish body: wide ellipse — use full available width
    const bw  = sw * 0.5;   // body half-width
    const bh  = sh * 0.42;  // body half-height
    const tailW = bw * 0.45;
    const tailH = bh * 1.1;

    s.strokeWeight(5);

    // Body
    s.stroke(70, 150, 225);
    s.ellipse(cx - bw * 0.08, cy, bw * 2, bh * 2);

    // Tail fin
    s.beginShape();
    s.vertex(cx + bw * 0.9,  cy);
    s.vertex(cx + bw * 0.9 + tailW,  cy - tailH);
    s.vertex(cx + bw * 0.9 + tailW * 0.25, cy);
    s.vertex(cx + bw * 0.9 + tailW,  cy + tailH);
    s.endShape(s.CLOSE);

    // Top fin
    s.strokeWeight(4);
    s.stroke(100, 175, 245);
    s.beginShape();
    s.vertex(cx - bw * 0.15, cy - bh * 0.85);
    s.bezierVertex(cx + bw * 0.15, cy - bh * 1.7, cx + bw * 0.55, cy - bh * 1.6, cx + bw * 0.4, cy - bh * 0.85);
    s.endShape();

    // Scales
    s.strokeWeight(3);
    s.stroke(130, 195, 255);
    s.drawingContext.setLineDash([8, 6]);
    for (let i = 0; i < 4; i++) {
      const sx = cx - bw * 0.45 + i * bw * 0.28;
      s.arc(sx, cy + bh * 0.1, bw * 0.38, bh * 0.55, s.PI, s.TWO_PI);
    }
    s.drawingContext.setLineDash([14, 10]);

    // Mouth
    s.strokeWeight(4);
    s.stroke(70, 150, 225);
    s.arc(cx - bw * 0.88, cy + bh * 0.08, bh * 0.28, bh * 0.28, 0, s.PI);

    // Eye — draw solid (no dash)
    s.drawingContext.setLineDash([]);
    s.strokeWeight(2.5);
    s.stroke(40, 40, 40);
    s.fill(255);
    s.ellipse(cx - bw * 0.6, cy - bh * 0.22, bh * 0.35, bh * 0.35);
    s.fill(30);
    s.noStroke();
    s.ellipse(cx - bw * 0.6, cy - bh * 0.22, bh * 0.17, bh * 0.17);
    s.noFill();
    s.drawingContext.setLineDash([14, 10]);

    // Label
    s.drawingContext.setLineDash([]);
    s.noStroke();
    s.fill(70, 140, 210);
    s.textFont('Arial');
    s.textStyle(s.BOLD);
    s.textSize(Math.max(16, sh * 0.1));
    s.textAlign(s.CENTER, s.TOP);
    s.text('Trace the fish! 🐟', cx, cy + bh + 14);
  }

  // ── Star ─────────────────────────────────────────────
  private drawStar(s: any, cx: number, cy: number, sw: number, sh: number) {
    const outer = Math.min(sw, sh) * 0.46;
    const inner = outer * 0.42;
    s.strokeWeight(5);
    s.stroke(255, 185, 0);
    s.beginShape();
    for (let i = 0; i < 10; i++) {
      const angle = (s.TWO_PI / 10) * i - s.HALF_PI;
      const r = i % 2 === 0 ? outer : inner;
      s.vertex(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
    }
    s.endShape(s.CLOSE);

    s.drawingContext.setLineDash([]);
    s.noStroke(); s.fill(230, 160, 0);
    s.textFont('Arial'); s.textStyle(s.BOLD);
    s.textSize(Math.max(16, sh * 0.1));
    s.textAlign(s.CENTER, s.TOP);
    s.text('Trace the star! ⭐', cx, cy + outer + 14);
  }

  // ── House ─────────────────────────────────────────────
  private drawHouse(s: any, cx: number, cy: number, sw: number, sh: number) {
    const hw  = sw * 0.36;   // half-width of house
    const hh  = sh * 0.44;   // wall height
    const rh  = sh * 0.32;   // roof height
    const top = cy - hh / 2 - rh;

    s.strokeWeight(5);

    // Roof
    s.stroke(210, 80, 60);
    s.triangle(cx - hw, cy - hh / 2, cx + hw, cy - hh / 2, cx, top);

    // Walls
    s.stroke(150, 110, 70);
    s.rect(cx - hw * 0.8, cy - hh / 2, hw * 1.6, hh);

    // Door
    s.stroke(100, 65, 35);
    s.rect(cx - hw * 0.2, cy + hh * 0.1, hw * 0.4, hh * 0.9);

    // Windows
    s.stroke(80, 155, 215);
    s.rect(cx - hw * 0.65, cy - hh * 0.25, hw * 0.32, sh * 0.16);
    s.rect(cx + hw * 0.33, cy - hh * 0.25, hw * 0.32, sh * 0.16);

    s.drawingContext.setLineDash([]);
    s.noStroke(); s.fill(200, 80, 55);
    s.textFont('Arial'); s.textStyle(s.BOLD);
    s.textSize(Math.max(16, sh * 0.1));
    s.textAlign(s.CENTER, s.TOP);
    s.text('Trace the house! 🏠', cx, cy + hh / 2 + 14);
  }

  // ── Cat ──────────────────────────────────────────────
  private drawCat(s: any, cx: number, cy: number, sw: number, sh: number) {
    const r = Math.min(sw * 0.32, sh * 0.38);

    s.strokeWeight(5);
    s.stroke(155, 120, 200);

    // Head
    s.ellipse(cx, cy + r * 0.15, r * 2, r * 1.85);

    // Ears
    s.triangle(cx - r * 0.75, cy - r * 0.72, cx - r * 1.1, cy - r * 1.55, cx - r * 0.2, cy - r * 0.78);
    s.triangle(cx + r * 0.75, cy - r * 0.72, cx + r * 1.1, cy - r * 1.55, cx + r * 0.2, cy - r * 0.78);

    // Whiskers
    s.strokeWeight(2.5);
    s.stroke(180, 145, 215);
    s.line(cx - r * 0.12, cy + r * 0.38, cx - r * 1.15, cy + r * 0.2);
    s.line(cx - r * 0.12, cy + r * 0.48, cx - r * 1.15, cy + r * 0.52);
    s.line(cx + r * 0.12, cy + r * 0.38, cx + r * 1.15, cy + r * 0.2);
    s.line(cx + r * 0.12, cy + r * 0.48, cx + r * 1.15, cy + r * 0.52);

    // Eyes — solid
    s.drawingContext.setLineDash([]);
    s.fill(255); s.strokeWeight(2.5); s.stroke(50, 30, 100);
    s.ellipse(cx - r * 0.42, cy - r * 0.05, r * 0.42, r * 0.42);
    s.ellipse(cx + r * 0.42, cy - r * 0.05, r * 0.42, r * 0.42);
    s.fill(55, 35, 115); s.noStroke();
    s.ellipse(cx - r * 0.42, cy - r * 0.05, r * 0.2, r * 0.26);
    s.ellipse(cx + r * 0.42, cy - r * 0.05, r * 0.2, r * 0.26);
    s.fill(255, 140, 175); s.noStroke();
    s.triangle(cx, cy + r * 0.3, cx - r * 0.14, cy + r * 0.46, cx + r * 0.14, cy + r * 0.46);
    s.noFill(); s.stroke(155, 120, 200); s.strokeWeight(2.5);
    s.arc(cx - r * 0.2, cy + r * 0.62, r * 0.3, r * 0.25, 0, s.PI);
    s.arc(cx + r * 0.2, cy + r * 0.62, r * 0.3, r * 0.25, 0, s.PI);
    s.noFill(); s.drawingContext.setLineDash([14, 10]); s.strokeWeight(5);

    s.drawingContext.setLineDash([]);
    s.noStroke(); s.fill(155, 120, 200);
    s.textFont('Arial'); s.textStyle(s.BOLD);
    s.textSize(Math.max(16, sh * 0.1));
    s.textAlign(s.CENTER, s.TOP);
    s.text('Trace the cat! 🐱', cx, cy + r * 1.15 + 14);
  }

  // ── Sun ──────────────────────────────────────────────
  private drawSun(s: any, cx: number, cy: number, sw: number, sh: number) {
    const r    = Math.min(sw * 0.26, sh * 0.32);
    const rayL = r * 0.42;
    const rays  = 12;

    s.strokeWeight(5);
    s.stroke(255, 182, 0);

    // Rays
    for (let i = 0; i < rays; i++) {
      const angle = (s.TWO_PI / rays) * i;
      s.line(
        cx + Math.cos(angle) * (r + 8),  cy + Math.sin(angle) * (r + 8),
        cx + Math.cos(angle) * (r + rayL), cy + Math.sin(angle) * (r + rayL)
      );
    }

    // Circle
    s.stroke(255, 155, 0);
    s.ellipse(cx, cy, r * 2, r * 2);

    // Face — solid
    s.drawingContext.setLineDash([]);
    s.fill(255, 198, 48); s.strokeWeight(3); s.stroke(220, 140, 0);
    s.ellipse(cx, cy, r * 2, r * 2);
    s.fill(70, 45, 0); s.noStroke();
    s.ellipse(cx - r * 0.3, cy - r * 0.22, r * 0.2, r * 0.2);
    s.ellipse(cx + r * 0.3, cy - r * 0.22, r * 0.2, r * 0.2);
    s.noFill(); s.stroke(175, 85, 0); s.strokeWeight(3);
    s.arc(cx, cy + r * 0.12, r * 0.6, r * 0.48, 0, s.PI);
    s.noFill(); s.drawingContext.setLineDash([14, 10]); s.strokeWeight(5);

    s.drawingContext.setLineDash([]);
    s.noStroke(); s.fill(215, 130, 0);
    s.textFont('Arial'); s.textStyle(s.BOLD);
    s.textSize(Math.max(16, sh * 0.1));
    s.textAlign(s.CENTER, s.TOP);
    s.text('Trace the sun! 🌞', cx, cy + r + rayL + 14);
  }

  // ── Init p5 canvas ───────────────────────────────────
  initCanvas() {
    if (this.canvas) { this.canvas.remove(); }
    const self = this;

    const sketch = (s: any) => {

      const getSize = () => {
        const holder = document.getElementById('sketch-holder');
        return holder
          ? { w: holder.clientWidth, h: holder.clientHeight }
          : { w: window.innerWidth, h: window.innerHeight };
      };

      s.setup = () => {
        const { w, h } = getSize();
        const cnv = s.createCanvas(w, h);
        cnv.parent('sketch-holder');
        cnv.style('border-radius', '18px');
        cnv.style('display', 'block');
        self.pg = s.createGraphics(w, h);
        self.pg.clear();
      };

      s.windowResized = () => {
        const { w, h } = getSize();
        s.resizeCanvas(w, h);
        // Recreate graphics buffer at new size (clears drawing)
        self.pg = s.createGraphics(w, h);
        self.pg.clear();
      };

      s.draw = () => {
        s.clear();
        s.background(255, 252, 245);
        self.drawGuide(s);
        s.image(self.pg, 0, 0);

        // Desktop mouse drawing
        if (s.mouseIsPressed && !self.isTouchActive) {
          self.applyBrush(s, s.mouseX, s.mouseY, s.pmouseX, s.pmouseY);
        }
      };

      s.touchStarted = () => {
        self.isTouchActive = true;
        if (s.touches && s.touches.length > 0) {
          const t: any = s.touches[0];
          self.applyBrush(s, t.x, t.y, t.x, t.y);
        }
        return false;
      };

      s.touchMoved = () => {
        if (s.touches && s.touches.length > 0) {
          const t: any = s.touches[0];
          self.applyBrush(s, t.x, t.y, s.pmouseX, s.pmouseY);
        }
        return false;
      };

      s.touchEnded = () => {
        self.isTouchActive = false;
        return false;
      };

      s.keyPressed = () => {
        if (s.key === 'c') { self.clearCanvas(); }
      };
    };

    this.canvas = new p5(sketch);
  }

  isTouchActive = false;   // guard to avoid double-drawing on touch devices

  selectSubject(i: number) {
    this.activeSubject = i;
    this.clearCanvas();     // fresh canvas for new shape
  }

  selectBrush(i: number)     { this.activeBrush     = i; }
  selectSize(i: number)      { this.activeBrushSize  = i; }
  selectBrushType(i: number) { this.activeBrushType  = i; }

  clearCanvas() {
    if (this.pg) { this.pg.clear(); }
  }
}
