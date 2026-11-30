export default class Automaton {
    constructor({
        rows,
        cols,
        cellSize = 25,
        freeColor = '#dbe7de',
        wallColor = '#293444',
    }) {
        this.rows = rows;
        this.cols = cols;
        this.cellSize = cellSize;
        this.freeColor = freeColor;
        this.wallColor = wallColor;

        this.birthRules = new Set([6, 7, 8]);
        this.survivalRules = new Set([3, 4, 5, 6, 7, 8]);

        this.grid = Array.from(
            { length: rows },
            () => Array(cols).fill(0),
        );
    }

    randomize(probability = 0.55) {
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                this.grid[row][col] = Math.random() < probability ? 1 : 0;
            }
        }
    }

    countAliveNeighbors(row, col) {
        let count = 0;

        for (let rowOffset = -1; rowOffset <= 1; rowOffset++) {
            for (let colOffset = -1; colOffset <= 1; colOffset++) {
                if (rowOffset === 0 && colOffset === 0) continue;

                const neighborRow = (row + rowOffset + this.rows) % this.rows;
                const neighborCol = (col + colOffset + this.cols) % this.cols;

                count += this.grid[neighborRow][neighborCol];
            }
        }

        return count;
    }

    nextGeneration() {
        const nextGrid = Array.from(
            { length: this.rows },
            () => Array(this.cols).fill(0),
        );

        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const neighbors = this.countAliveNeighbors(row, col);

                const rules = this.grid[row][col] === 1
                    ? this.survivalRules
                    : this.birthRules;

                nextGrid[row][col] = rules.has(neighbors) ? 1 : 0;
            }
        }

        this.grid = nextGrid;
    }

    generate(probability = 0.55, generations = 8) {
        this.randomize(probability);

        for (let generation = 0; generation < generations; generation++) {
            this.nextGeneration();
        }
    }

    getFreeCells() {
        const cells = [];

        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                if (this.grid[row][col] === 1) {
                    cells.push({ row, col });
                }
            }
        }

        return cells;
    }

    positionToCell({ x, y }) {
        return {
            row: Math.floor(y / this.cellSize),
            col: Math.floor(x / this.cellSize),
        };
    }

    cellToPosition({ row, col }) {
        return {
            x: (col + 0.5) * this.cellSize,
            y: (row + 0.5) * this.cellSize,
        };
    }

    draw(ctx) {
        const size = this.cellSize;

        const colors = {
            grass: '#507653',
            water: '#94cfc5',
            sand: '#eddda9',
            vegetation: '#739164',
            wave: '#c3e7dc',
        };

        const isLand = (row, col) =>
            row >= 0 &&
            row < this.rows &&
            col >= 0 &&
            col < this.cols &&
            this.grid[row][col] === 1;

        // Fond uniforme : plus de damier.
        ctx.fillStyle = colors.water;
        ctx.fillRect(0, 0, this.cols * size, this.rows * size);

        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const x = col * size;
                const y = row * size;
                const motif = (row * 17 + col * 31) % 19;

                if (isLand(row, col)) {
                    ctx.fillStyle = colors.grass;
                    ctx.fillRect(x, y, size, size);

                    // Sable sur les bords de terre qui touchent l’eau.
                    const shore = size * 0.15;
                    ctx.fillStyle = colors.sand;

                    if (!isLand(row - 1, col)) {
                        ctx.fillRect(x, y, size, shore);
                    }

                    if (!isLand(row + 1, col)) {
                        ctx.fillRect(x, y + size - shore, size, shore);
                    }

                    if (!isLand(row, col - 1)) {
                        ctx.fillRect(x, y, shore, size);
                    }

                    if (!isLand(row, col + 1)) {
                        ctx.fillRect(x + size - shore, y, shore, size);
                    }

                    // Quelques touches de végétation, espacées.
                    if (motif === 0) {
                        ctx.strokeStyle = colors.vegetation;
                        ctx.lineWidth = Math.max(1, size * 0.045);
                        ctx.lineCap = 'round';

                        ctx.beginPath();
                        ctx.moveTo(x + size * 0.42, y + size * 0.62);
                        ctx.lineTo(x + size * 0.36, y + size * 0.48);
                        ctx.moveTo(x + size * 0.53, y + size * 0.62);
                        ctx.lineTo(x + size * 0.57, y + size * 0.46);
                        ctx.stroke();
                    }
                } else if (motif === 1) {
                    // Vaguelettes discrètes et peu nombreuses.
                    ctx.strokeStyle = colors.wave;
                    ctx.lineWidth = Math.max(1, size * 0.045);
                    ctx.lineCap = 'round';

                    ctx.beginPath();
                    ctx.moveTo(x + size * 0.30, y + size * 0.50);
                    ctx.quadraticCurveTo(
                        x + size * 0.50,
                        y + size * 0.62,
                        x + size * 0.70,
                        y + size * 0.50,
                    );
                    ctx.stroke();
                }
            }
        }
    }
}