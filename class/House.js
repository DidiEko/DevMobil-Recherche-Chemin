export default class House {
  draw(ctx) {
    ctx.save();

    this.drawShadow(ctx);
    this.drawFacade(ctx);
    this.drawChimney(ctx);
    this.drawRoof(ctx);
    this.drawDoor(ctx);
    this.drawWindows(ctx);
    this.drawStep(ctx);

    ctx.restore();
  }

  drawShadow(ctx) {
    ctx.fillStyle = '#263e3540';
    ctx.beginPath();
    ctx.ellipse(0, 0.31, 0.34, 0.08, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  drawFacade(ctx) {
    ctx.fillStyle = '#f8e7bc';
    ctx.fillRect(-0.28, -0.08, 0.56, 0.38);

    ctx.fillStyle = '#a96833';
    ctx.fillRect(-0.28, -0.08, 0.045, 0.38);
    ctx.fillRect(0.235, -0.08, 0.045, 0.38);
    ctx.fillRect(-0.28, 0.25, 0.56, 0.05);
  }

  drawChimney(ctx) {
    ctx.fillStyle = '#777867';
    ctx.fillRect(0.17, -0.35, 0.09, 0.23);

    ctx.fillStyle = '#949383';
    ctx.fillRect(0.155, -0.37, 0.12, 0.045);
  }

  drawRoof(ctx) {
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

    // Bordure du toit
    ctx.strokeStyle = '#f09658';
    ctx.lineWidth = 0.045;

    ctx.beginPath();
    ctx.moveTo(-0.34, -0.055);
    ctx.lineTo(0, -0.36);
    ctx.lineTo(0.34, -0.055);
    ctx.stroke();
  }

  drawDoor(ctx) {
    ctx.fillStyle = '#a95332';
    ctx.fillRect(-0.075, 0.08, 0.15, 0.22);

    ctx.fillStyle = '#efc461';
    ctx.beginPath();
    ctx.arc(0.04, 0.2, 0.012, 0, Math.PI * 2);
    ctx.fill();
  }

  drawWindows(ctx) {
    for (const side of [-1, 1]) {
      const x = side * 0.17;

      ctx.fillStyle = '#a96833';
      ctx.fillRect(x - 0.06, 0.035, 0.12, 0.13);

      ctx.fillStyle = '#ffe5a0';
      ctx.fillRect(x - 0.04, 0.055, 0.08, 0.09);

      ctx.fillStyle = '#a96833';
      ctx.fillRect(x - 0.008, 0.055, 0.016, 0.09);
    }
  }

  drawStep(ctx) {
    ctx.fillStyle = '#969384';
    ctx.fillRect(-0.11, 0.29, 0.22, 0.045);
  }
}