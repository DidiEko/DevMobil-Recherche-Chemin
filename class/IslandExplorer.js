import Circle from './Circle.js';

export default class IslandExplorer extends Circle {
  draw(ctx) {
    ctx.save();

    super.draw(ctx);

    const scale = this.radius * 0.75;
    ctx.translate(this.position.x, this.position.y);
    ctx.scale(scale, scale);

    this.drawFeet(ctx);
    this.drawBody(ctx);
    this.drawSweater(ctx);
    this.drawHead(ctx);

    ctx.restore();
  }

  drawEllipse(ctx, x, y, rx, ry, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  drawFeet(ctx) {
    this.drawEllipse(ctx, 0, 1.08, 0.95, 0.2, '#203a3540');
    this.drawEllipse(ctx, -0.38, 1.02, 0.28, 0.17, '#292b32');
    this.drawEllipse(ctx, 0.38, 1.02, 0.28, 0.17, '#292b32');
  }

  drawBody(ctx) {
    // Ailes
    this.drawEllipse(ctx, -0.85, 0.4, 0.25, 0.48, '#21a7be');
    this.drawEllipse(ctx, 0.85, 0.4, 0.25, 0.48, '#21a7be');

    // Ventre
    ctx.strokeStyle = '#30343c';
    ctx.lineWidth = 0.08;

    this.drawEllipse(ctx, 0, 0.38, 0.83, 0.67, '#fff8e8');
    ctx.stroke();
  }

  drawSweater(ctx) {
    ctx.save();

    // Limite le pull à la silhouette du corps.
    ctx.beginPath();
    ctx.ellipse(0, 0.38, 0.83, 0.67, 0, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = '#f5c52b';
    ctx.fillRect(-1, -0.18, 2, 0.95);

    const spots = [
      [-0.55, 0.05],
      [0.45, 0.03],
      [-0.08, 0.3],
      [-0.65, 0.52],
      [0.55, 0.48],
      [0.02, 0.72],
    ];

    for (const [x, y] of spots) {
      this.drawEllipse(ctx, x, y, 0.2, 0.12, '#fff3b0');
    }

    ctx.restore();
  }

  drawHead(ctx) {
    this.drawEllipse(ctx, 0, -0.48, 0.94, 0.79, '#303139');
    this.drawEllipse(ctx, 0, -0.02, 0.65, 0.23, '#fff8e8');

    this.drawEyes(ctx);
    this.drawBeak(ctx);
  }

  drawEyes(ctx) {
    for (const side of [-1, 1]) {
      const x = side * 0.52;

      this.drawEllipse(ctx, x, -0.56, 0.26, 0.36, '#f5f6ef');

      ctx.strokeStyle = '#303139';
      ctx.lineWidth = 0.105;
      ctx.lineCap = 'round';

      ctx.beginPath();
      ctx.moveTo(x, -0.78);
      ctx.lineTo(x, -0.34);
      ctx.moveTo(x - 0.15, -0.56);
      ctx.lineTo(x + 0.15, -0.56);
      ctx.stroke();
    }
  }

  drawBeak(ctx) {
    this.drawEllipse(ctx, 0, -0.17, 0.43, 0.16, '#e99b14');
    this.drawEllipse(ctx, 0, -0.22, 0.43, 0.12, '#ffd23f');
  }
}