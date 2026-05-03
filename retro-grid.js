// Retro Grid Effect - Vanilla JavaScript implementation
class RetroGrid {
  constructor(canvasId, options = {}) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    
    this.ctx = this.canvas.getContext('2d');
    this.gridColor = options.gridColor || '#666';
    this.showScanlines = options.showScanlines !== false;
    this.glowEffect = options.glowEffect !== false;
    this.animationId = null;
    
    this.init();
  }
  
  init() {
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
    this.animate();
  }
  
  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 102, g: 102, b: 102 };
  }
  
  drawGrid() {
    const cellWidth = 120;
    const cellHeight = 80;
    const numCellsWide = Math.ceil(this.canvas.width / cellWidth) + 2;
    const numCellsHigh = Math.ceil(this.canvas.height / cellHeight) + 2;
    
    const rgb = this.hexToRgb(this.gridColor);
    
    // Draw vertical lines
    for (let x = 0; x < numCellsWide; x++) {
      const xPos = x * cellWidth;
      
      if (this.glowEffect) {
        this.ctx.shadowBlur = 5;
        this.ctx.shadowColor = this.gridColor;
      }
      
      this.ctx.strokeStyle = this.gridColor;
      this.ctx.lineWidth = 1;
      this.ctx.globalAlpha = 0.3;
      
      this.ctx.beginPath();
      this.ctx.moveTo(xPos, 0);
      this.ctx.lineTo(xPos, this.canvas.height);
      this.ctx.stroke();
    }
    
    // Draw horizontal lines
    for (let y = 0; y < numCellsHigh; y++) {
      const yPos = y * cellHeight;
      
      this.ctx.strokeStyle = this.gridColor;
      this.ctx.lineWidth = 1;
      this.ctx.globalAlpha = 0.3;
      
      this.ctx.beginPath();
      this.ctx.moveTo(0, yPos);
      this.ctx.lineTo(this.canvas.width, yPos);
      this.ctx.stroke();
    }
    
    this.ctx.shadowBlur = 0;
    this.ctx.globalAlpha = 1;
  }
  
  drawScanlines() {
    if (!this.showScanlines) return;
    
    this.ctx.globalAlpha = 0.05;
    this.ctx.fillStyle = '#000000';
    
    for (let y = 0; y < this.canvas.height; y += 4) {
      this.ctx.fillRect(0, y, this.canvas.width, 2);
    }
    
    this.ctx.globalAlpha = 1;
  }
  
  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Draw background gradient
    const rgb = this.hexToRgb(this.gridColor);
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
    gradient.addColorStop(0, `rgba(${rgb.r * 0.1}, ${rgb.g * 0.1}, ${rgb.b * 0.1}, 0.2)`);
    gradient.addColorStop(1, `rgba(${rgb.r * 0.05}, ${rgb.g * 0.05}, ${rgb.b * 0.05}, 0.1)`);
    
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.drawGrid();
    this.drawScanlines();
    
    this.animationId = requestAnimationFrame(() => this.animate());
  }
  
  updateColor(color) {
    this.gridColor = color;
  }
  
  updateScanlines(show) {
    this.showScanlines = show;
  }
  
  updateGlow(show) {
    this.glowEffect = show;
  }
  
  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    window.removeEventListener('resize', this.resizeCanvas);
  }
}

// Initialize the retro grid
document.addEventListener('DOMContentLoaded', function() {
  window.retroGrid = new RetroGrid('retro-grid', {
    gridColor: '#666',
    showScanlines: true,
    glowEffect: true
  });
});
