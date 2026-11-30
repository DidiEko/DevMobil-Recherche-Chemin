import House from './House.js';

export default class SceneRenderer {
  constructor({ canvas, stage, circle }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.stage = stage;
    this.circle = circle;
    this.house = new House();
  }

  drawDestination(destination, reachable) {
    if (destination === null) return;

    const ctx = this.ctx;
    const { x, y } = this.stage.cellToPosition(destination);
    const size = this.stage.cellSize;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);

    this.drawDestinationMarker(ctx, reachable);
    this.house.draw(ctx);

    ctx.restore();
  }

  drawDestinationMarker(ctx, reachable) {
    ctx.fillStyle = '#fff4d630';
    ctx.strokeStyle = reachable ? '#fff4d6' : '#dc2626';
    ctx.lineWidth = 0.055;

    ctx.beginPath();
    ctx.arc(0, 0, 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  drawPath(startCell) {
    if (!startCell) return;

    const ctx = this.ctx;
    const size = this.stage.cellSize;
    let cell = startCell;

    ctx.save();
    ctx.fillStyle = '#fff0c2';

    // Limite de sécurité pour éviter une boucle infinie.
    const maxSteps = this.stage.rows * this.stage.cols;

    for (let step = 0; step < maxSteps; step++) {
      const next = this.stage.flowMap[cell.row]?.[cell.col];

      if (
        !next ||
        (next.row === cell.row && next.col === cell.col)
      ) {
        break;
      }

      const from = this.stage.cellToPosition(cell);
      const to = this.stage.cellToPosition(next);
      const angle = Math.atan2(to.y - from.y, to.x - from.x);

      ctx.save();
      ctx.translate(
        (from.x + to.x) / 2,
        (from.y + to.y) / 2,
      );
      ctx.rotate(angle);

      // Deux petites empreintes orientées dans le sens du trajet.
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(
          side * size * 0.09,
          side * size * 0.09,
          size * 0.075,
          size * 0.045,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }

      ctx.restore();
      cell = next;
    }

    ctx.restore();
  }

  draw(destination, reachable, currentCell) {
    this.ctx.clearRect(
      0,
      0,
      this.canvas.width,
      this.canvas.height,
    );

    this.stage.draw(this.ctx);

    if (destination && reachable) {
      this.drawPath(currentCell);
    }

    this.drawDestination(destination, reachable);
    this.circle.draw(this.ctx);
  }
}