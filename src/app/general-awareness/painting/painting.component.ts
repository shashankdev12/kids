import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Location } from '@angular/common';

interface PaintImage {
  name: string;
  image: string;
  category: string;
}

interface Tool {
  name: string;
  icon: string;
  type: 'brush' | 'eraser' | 'fill' | 'spray';
}

@Component({
  selector: 'app-painting',
  templateUrl: './painting.component.html',
  styleUrls: ['./painting.component.css']
})
export class PaintingComponent implements AfterViewInit {
  @ViewChild('referenceCanvas') referenceCanvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('drawCanvas') drawCanvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('audioRef') audioRef!: ElementRef<HTMLAudioElement>;

  private referenceCtx!: CanvasRenderingContext2D;
  private drawCtx!: CanvasRenderingContext2D;
  private isDrawing = false;
  public selectedColor = '#FF6B6B';
  public brushSize = 10;
  public currentImageIndex = 0;
  public selectedTool: Tool['type'] = 'brush';
  public selectedCategory = 'all';

  public tools: Tool[] = [
    { name: 'Brush', icon: '🖌️', type: 'brush' },
    { name: 'Eraser', icon: '🧹', type: 'eraser' },
    { name: 'Spray', icon: '💨', type: 'spray' },
    { name: 'Fill', icon: '🪣', type: 'fill' }
  ];

  public colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
    '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B739', '#52BE80',
    '#E74C3C', '#3498DB', '#2ECC71', '#F39C12', '#9B59B6',
    '#1ABC9C', '#E67E22', '#34495E', '#95A5A6', '#FFFFFF'
  ];

  public allPaintImages: PaintImage[] = [
    // Family
    { name: 'Baby Boy', image: '/assets/family/baby-boy.png', category: 'family' },
    { name: 'Baby Girl', image: '/assets/family/baby-girl.png', category: 'family' },
    { name: 'Dad', image: '/assets/family/dad.png', category: 'family' },
    { name: 'Mother', image: '/assets/family/mother.png', category: 'family' },
    { name: 'Uncle', image: '/assets/family/uncle.png', category: 'family' },
    { name: 'Aunty', image: '/assets/family/aunty.png', category: 'family' },
    { name: 'Brother', image: '/assets/family/boy.png', category: 'family' },
    { name: 'Sister', image: '/assets/family/sister.png', category: 'family' },
    { name: 'Grandfather', image: '/assets/family/old-man.png', category: 'family' },
    { name: 'Grandmother', image: '/assets/family/old-woman.png', category: 'family' },
    { name: 'Family', image: '/assets/family/family.png', category: 'family' },
    // Fruits
    { name: 'Apple', image: '/assets/fruits/avocado.png', category: 'fruits' },
    { name: 'Banana', image: '/assets/fruits/banana.png', category: 'fruits' },
    { name: 'Grape', image: '/assets/fruits/grape.png', category: 'fruits' },
    { name: 'Guava', image: '/assets/fruits/guava.png', category: 'fruits' },
    { name: 'Mango', image: '/assets/fruits/mango.png', category: 'fruits' },
    { name: 'Orange', image: '/assets/fruits/orange.png', category: 'fruits' },
    { name: 'Peach', image: '/assets/fruits/peach.png', category: 'fruits' },
    { name: 'Pineapple', image: '/assets/fruits/pineapple.png', category: 'fruits' },
    { name: 'Strawberry', image: '/assets/fruits/strawberry.png', category: 'fruits' },
    { name: 'Watermelon', image: '/assets/fruits/watermelon.png', category: 'fruits' }
  ];

  public paintImages: PaintImage[] = [];

  constructor(private location: Location) {}

  ngAfterViewInit() {
    this.filterImages();
    this.initCanvases();
    this.loadReferenceImage();
    this.loadDrawOutline();
  }

  filterImages() {
    if (this.selectedCategory === 'all') {
      this.paintImages = this.allPaintImages;
    } else {
      this.paintImages = this.allPaintImages.filter(img => img.category === this.selectedCategory);
    }
    this.currentImageIndex = 0;
  }

  changeCategory(category: string) {
    this.selectedCategory = category;
    this.filterImages();
    this.loadReferenceImage();
    this.loadDrawOutline();
    this.playSound();
  }

  initCanvases() {
    const referenceCanvas = this.referenceCanvasRef.nativeElement;
    const drawCanvas = this.drawCanvasRef.nativeElement;
    
    this.referenceCtx = referenceCanvas.getContext('2d')!;
    this.drawCtx = drawCanvas.getContext('2d')!;
    
    referenceCanvas.width = referenceCanvas.offsetWidth;
    referenceCanvas.height = referenceCanvas.offsetHeight;
    drawCanvas.width = drawCanvas.offsetWidth;
    drawCanvas.height = drawCanvas.offsetHeight;
  }

  loadReferenceImage() {
    const canvas = this.referenceCanvasRef.nativeElement;
    const img = new Image();
    img.src = this.paintImages[this.currentImageIndex].image;
    
    img.onload = () => {
      this.referenceCtx.clearRect(0, 0, canvas.width, canvas.height);
      const scale = Math.min(canvas.width / img.width, canvas.height / img.height) * 0.8;
      const x = (canvas.width - img.width * scale) / 2;
      const y = (canvas.height - img.height * scale) / 2;
      this.referenceCtx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };
  }

  loadDrawOutline() {
    const canvas = this.drawCanvasRef.nativeElement;
    const img = new Image();
    img.src = this.paintImages[this.currentImageIndex].image;
    
    img.onload = () => {
      this.drawCtx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Create outline effect
      const scale = Math.min(canvas.width / img.width, canvas.height / img.height) * 0.8;
      const x = (canvas.width - img.width * scale) / 2;
      const y = (canvas.height - img.height * scale) / 2;
      
      // Draw image to get outline
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = img.width * scale;
      tempCanvas.height = img.height * scale;
      const tempCtx = tempCanvas.getContext('2d')!;
      tempCtx.drawImage(img, 0, 0, img.width * scale, img.height * scale);
      
      // Apply edge detection for outline
      const imageData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
      const outlineData = this.createOutline(imageData);
      
      this.drawCtx.putImageData(outlineData, x, y);
    };
  }

  createOutline(imageData: ImageData): ImageData {
    const data = imageData.data;
    const width = imageData.width;
    const height = imageData.height;
    const outlineData = new ImageData(width, height);
    
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = (y * width + x) * 4;
        const alpha = data[idx + 3];
        
        // Check if pixel has transparency change (edge detection)
        const topAlpha = data[((y - 1) * width + x) * 4 + 3];
        const bottomAlpha = data[((y + 1) * width + x) * 4 + 3];
        const leftAlpha = data[(y * width + (x - 1)) * 4 + 3];
        const rightAlpha = data[(y * width + (x + 1)) * 4 + 3];
        
        const isEdge = Math.abs(alpha - topAlpha) > 50 || 
                       Math.abs(alpha - bottomAlpha) > 50 ||
                       Math.abs(alpha - leftAlpha) > 50 || 
                       Math.abs(alpha - rightAlpha) > 50;
        
        if (isEdge && alpha > 0) {
          outlineData.data[idx] = 0;     // R
          outlineData.data[idx + 1] = 0; // G
          outlineData.data[idx + 2] = 0; // B
          outlineData.data[idx + 3] = 255; // A
        }
      }
    }
    
    return outlineData;
  }

  startDrawing(event: MouseEvent | TouchEvent) {
    this.isDrawing = true;
    this.draw(event);
  }

  stopDrawing() {
    this.isDrawing = false;
    this.drawCtx.beginPath();
  }

  draw(event: MouseEvent | TouchEvent) {
    if (!this.isDrawing) return;

    const canvas = this.drawCanvasRef.nativeElement;
    const ctx = this.drawCtx;
    const rect = canvas.getBoundingClientRect();
    
    let clientX: number, clientY: number;
    
    if (event instanceof MouseEvent) {
      clientX = event.clientX;
      clientY = event.clientY;
    } else {
      event.preventDefault();
      clientX = event.touches[0].clientX;
      clientY = event.touches[0].clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    if (this.selectedTool === 'brush') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = this.brushSize;
      ctx.lineCap = 'round';
      ctx.strokeStyle = this.selectedColor;
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    } else if (this.selectedTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = this.brushSize * 2;
      ctx.lineCap = 'round';
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    } else if (this.selectedTool === 'spray') {
      ctx.globalCompositeOperation = 'source-over';
      const density = 20;
      for (let i = 0; i < density; i++) {
        const offsetX = (Math.random() - 0.5) * this.brushSize * 2;
        const offsetY = (Math.random() - 0.5) * this.brushSize * 2;
        ctx.fillStyle = this.selectedColor;
        ctx.fillRect(x + offsetX, y + offsetY, 1, 1);
      }
    } else if (this.selectedTool === 'fill') {
      this.floodFill(x, y);
    }
  }

  floodFill(startX: number, startY: number) {
    const canvas = this.drawCanvasRef.nativeElement;
    const ctx = this.drawCtx;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    
    const targetColor = this.getPixelColor(pixels, startX, startY, canvas.width);
    const fillColor = this.hexToRgb(this.selectedColor);
    
    if (this.colorsMatch(targetColor, fillColor)) return;
    
    const stack = [[Math.floor(startX), Math.floor(startY)]];
    const visited = new Set<string>();
    
    while (stack.length > 0) {
      const [x, y] = stack.pop()!;
      const key = `${x},${y}`;
      
      if (visited.has(key)) continue;
      if (x < 0 || x >= canvas.width || y < 0 || y >= canvas.height) continue;
      
      const currentColor = this.getPixelColor(pixels, x, y, canvas.width);
      if (!this.colorsMatch(currentColor, targetColor)) continue;
      
      visited.add(key);
      this.setPixelColor(pixels, x, y, canvas.width, fillColor);
      
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
    
    ctx.putImageData(imageData, 0, 0);
  }

  getPixelColor(pixels: Uint8ClampedArray, x: number, y: number, width: number): number[] {
    const index = (Math.floor(y) * width + Math.floor(x)) * 4;
    return [pixels[index], pixels[index + 1], pixels[index + 2], pixels[index + 3]];
  }

  setPixelColor(pixels: Uint8ClampedArray, x: number, y: number, width: number, color: number[]) {
    const index = (y * width + x) * 4;
    pixels[index] = color[0];
    pixels[index + 1] = color[1];
    pixels[index + 2] = color[2];
    pixels[index + 3] = 255;
  }

  colorsMatch(color1: number[], color2: number[]): boolean {
    return color1[0] === color2[0] && color1[1] === color2[1] && 
           color1[2] === color2[2] && color1[3] === color2[3];
  }

  hexToRgb(hex: string): number[] {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? [
      parseInt(result[1], 16),
      parseInt(result[2], 16),
      parseInt(result[3], 16),
      255
    ] : [0, 0, 0, 255];
  }

  selectTool(tool: Tool['type']) {
    this.selectedTool = tool;
    this.playSound();
  }

  selectColor(color: string) {
    this.selectedColor = color;
    this.playSound();
  }

  clearCanvas() {
    this.loadDrawOutline();
    this.playSound();
  }

  nextImage() {
    if (this.currentImageIndex < this.paintImages.length - 1) {
      this.currentImageIndex++;
      this.loadReferenceImage();
      this.loadDrawOutline();
      this.playSound();
    }
  }

  previousImage() {
    if (this.currentImageIndex > 0) {
      this.currentImageIndex--;
      this.loadReferenceImage();
      this.loadDrawOutline();
      this.playSound();
    }
  }

  playSound() {
    if (this.audioRef?.nativeElement) {
      this.audioRef.nativeElement.currentTime = 0;
      this.audioRef.nativeElement.play();
    }
  }

  goBack() {
    this.location.back();
  }
}
