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

        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const x = col * size;
                const y = row * size;
                const isGrass = this.grid[row][col] === 1;
                const variant = (row * 13 + col * 7) % 3;

                // Couleurs légèrement différentes selon les cases
                const grassColors = ['#a7ca7e', '#afcf87', '#b4d38c'];
                const waterColors = ['#79c5be', '#7cc9c2', '#80ccc5'];

                ctx.fillStyle = isGrass
                    ? grassColors[variant]
                    : waterColors[variant];

                ctx.fillRect(x, y, size, size);

                if (isGrass && variant === 0) {
                    // Petits brins d’herbe
                    ctx.strokeStyle = '#85b265';
                    ctx.lineWidth = Math.max(1, size * 0.04);
                    ctx.beginPath();
                    ctx.moveTo(x + size * 0.35, y + size * 0.65);
                    ctx.lineTo(x + size * 0.30, y + size * 0.48);
                    ctx.moveTo(x + size * 0.35, y + size * 0.65);
                    ctx.lineTo(x + size * 0.44, y + size * 0.52);
                    ctx.stroke();
                }

                if (!isGrass && variant === 1) {
                    // Petites vaguelettes
                    ctx.strokeStyle = '#b1e3dc';
                    ctx.lineWidth = Math.max(1, size * 0.04);
                    ctx.beginPath();
                    ctx.arc(
                        x + size * 0.5,
                        y + size * 0.35,
                        size * 0.2,
                        0.25,
                        Math.PI - 0.25,
                    );
                    ctx.stroke();
                }
            }
        }
    }
}