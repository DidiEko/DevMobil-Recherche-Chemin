import Vector2D from './Vector2D.js';

export default class PathFollower {
  constructor({ circle, stage, tweens, cell, speed = 0.15 }) {
    this.circle = circle;
    this.stage = stage;
    this.tweens = tweens;
    this.cell = { ...cell };
    this.speed = speed;
    this.isMoving = false;
    this.onArrival = null;
    this.movementTween = null;
  }

  start() {
    if (this.isMoving) return;

    const next = this.stage.flowMap[this.cell.row][this.cell.col];

    if (next === null) return;

    this.isMoving = true;
    this.moveToNextCell();
  }

  moveToNextCell() {
    const next = this.stage.flowMap[this.cell.row][this.cell.col];

    if (next.row === this.cell.row && next.col === this.cell.col) {
      this.isMoving = false;
      this.onArrival?.();
      return;
    }

    const start = this.circle.position.clone();
    const end = new Vector2D(this.stage.cellToPosition(next));

    const distance = Math.hypot(
      end.x - start.x,
      end.y - start.y,
    );

    this.movementTween = this.tweens.create({
      from: 0,
      to: 1,
      dur: distance / this.speed,
      ease: 'linear',

      animate: progress => {
        this.circle.position = start.clone().lerp(end, progress);
      },

      onComplete: () => {
        this.cell = { ...next };
        this.moveToNextCell();
      },
    });
  }
  resize(previousSize, transposed = false) {
    // Position actuelle exprimée en unités de grille.
    const x = this.circle.position.x / previousSize;
    const y = this.circle.position.y / previousSize;

    if (transposed) {
      this.cell = {
        row: this.cell.col,
        col: this.cell.row,
      };
    }

    this.circle.position = new Vector2D({
      x: (transposed ? y : x) * this.stage.cellSize,
      y: (transposed ? x : y) * this.stage.cellSize,
    });

    if (this.isMoving) {
      // Reprend le segment depuis la position adaptée.
      // Sa durée restante est recalculée avec la même vitesse.
      this.tweens.delete(this.movementTween);
      this.moveToNextCell();
    } else {
      this.circle.position = new Vector2D(
        this.stage.cellToPosition(this.cell),
      );
    }
  }
}