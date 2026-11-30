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

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);

    // Repère de destination
    ctx.fillStyle = '#fff4d630';
    ctx.strokeStyle = reachable ? '#fff4d6' : '#dc2626';
    ctx.lineWidth = 0.055;

    ctx.beginPath();
    ctx.arc(0, 0, 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ombre
    ctx.fillStyle = '#263e3540';
    ctx.beginPath();
    ctx.ellipse(0, 0.31, 0.34, 0.08, 0, 0, Math.PI * 2);
    ctx.fill();

    // Façade crème
    ctx.fillStyle = '#f8e7bc';
    ctx.fillRect(-0.28, -0.08, 0.56, 0.38);

    // Poutres en bois
    ctx.fillStyle = '#a96833';
    ctx.fillRect(-0.28, -0.08, 0.045, 0.38);
    ctx.fillRect(0.235, -0.08, 0.045, 0.38);
    ctx.fillRect(-0.28, 0.25, 0.56, 0.05);

    // Cheminée
    ctx.fillStyle = '#777867';
    ctx.fillRect(0.17, -0.35, 0.09, 0.23);
    ctx.fillStyle = '#949383';
    ctx.fillRect(0.155, -0.37, 0.12, 0.045);

    // Toit rouge
    ctx.fillStyle = '#d8543f';
    ctx.strokeStyle = '#a63c31';
    ctx.lineWidth = 0.035;
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(-0.36, -0.06);
    ctx.lineTo(0, -0.39);
    ctx.lineTo(0.36, -0.06);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Bord du toit
    ctx.strokeStyle = '#f09658';
    ctx.lineWidth = 0.045;

    ctx.beginPath();
    ctx.moveTo(-0.34, -0.055);
    ctx.lineTo(0, -0.36);
    ctx.lineTo(0.34, -0.055);
    ctx.stroke();

    // Porte
    ctx.fillStyle = '#a95332';
    ctx.fillRect(-0.075, 0.08, 0.15, 0.22);

    ctx.fillStyle = '#efc461';
    ctx.beginPath();
    ctx.arc(0.04, 0.2, 0.012, 0, Math.PI * 2);
    ctx.fill();

    // Fenêtres éclairées
    for (const side of [-1, 1]) {
      const windowX = side * 0.17;

      ctx.fillStyle = '#a96833';
      ctx.fillRect(windowX - 0.06, 0.035, 0.12, 0.13);

      ctx.fillStyle = '#ffe5a0';
      ctx.fillRect(windowX - 0.04, 0.055, 0.08, 0.09);

      ctx.fillStyle = '#a96833';
      ctx.fillRect(windowX - 0.008, 0.055, 0.016, 0.09);
    }

    // Marche devant la porte
    ctx.fillStyle = '#969384';
    ctx.fillRect(-0.11, 0.29, 0.22, 0.045);

    ctx.restore();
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