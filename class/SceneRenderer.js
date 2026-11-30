export default class SceneRenderer {
  constructor({ canvas, stage, circle }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.stage = stage;
    this.circle = circle;
  }

  drawDestination(destination, reachable) {
    if (destination === null) return;

    const ctx = this.ctx;
    const { x, y } = this.stage.cellToPosition(destination);
    const size = this.stage.cellSize;

    // Contour vert si accessible, rouge sinon
    ctx.strokeStyle = reachable ? '#fff4d6' : '#dc2626';
    ctx.lineWidth = Math.max(2, size * 0.07);

    ctx.beginPath();
    ctx.arc(x, y, size * 0.42, 0, Math.PI * 2);
    ctx.stroke();

    // Mât du drapeau
    ctx.beginPath();
    ctx.moveTo(x - size * 0.12, y + size * 0.22);
    ctx.lineTo(x - size * 0.12, y - size * 0.3);
    ctx.stroke();

    // Drapeau orange ou rouge
    ctx.fillStyle = reachable ? '#d77a50' : '#dc2626';

    ctx.beginPath();
    ctx.moveTo(x - size * 0.1, y - size * 0.3);
    ctx.lineTo(x + size * 0.26, y - size * 0.18);
    ctx.lineTo(x - size * 0.1, y - size * 0.05);
    ctx.closePath();
    ctx.fill();
  }

  draw(destination, reachable) {
    this.ctx.clearRect(
      0,
      0,
      this.canvas.width,
      this.canvas.height,
    );

    this.stage.draw(this.ctx);
    this.drawDestination(destination, reachable);
    this.circle.draw(this.ctx);
  }
}