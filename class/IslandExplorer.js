import Circle from './Circle.js';

export default class IslandExplorer extends Circle {
    draw(ctx) {
        const { x, y } = this.position;
        const r = this.radius;

        // Disque clair pour détacher le personnage du terrain.
        ctx.fillStyle = '#fff8e7';
        ctx.strokeStyle = '#304a3b';
        ctx.lineWidth = Math.max(1.5, r * 0.12);

        ctx.beginPath();
        ctx.arc(x, y, r * 1.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Visage circulaire
        ctx.fillStyle = '#f6c5a1';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        // Yeux
        ctx.fillStyle = '#4d4738';

        for (const side of [-1, 1]) {
            ctx.beginPath();
            ctx.arc(
                x + side * r * 0.32,
                y + r * 0.05,
                r * 0.1,
                0,
                Math.PI * 2,
            );
            ctx.fill();
        }

        // Sourire
        ctx.strokeStyle = '#9c6151';
        ctx.lineWidth = Math.max(1, r * 0.09);
        ctx.beginPath();
        ctx.arc(x, y + r * 0.2, r * 0.23, 0.15, Math.PI - 0.15);
        ctx.stroke();

        // Chapeau de paille
        ctx.fillStyle = '#eac978';
        ctx.beginPath();
        ctx.ellipse(
            x, y - r * 0.62,
            r * 0.78, r * 0.65,
            0, Math.PI, Math.PI * 2,
        );
        ctx.fill();

        // Ruban vert
        ctx.fillStyle = '#55826a';
        ctx.fillRect(
            x - r * 0.76, y - r * 0.78,
            r * 1.52, r * 0.2,
        );

        // Bord du chapeau
        ctx.fillStyle = '#efd58a';
        ctx.beginPath();
        ctx.ellipse(
            x, y - r * 0.57,
            r * 1.22, r * 0.23,
            0, 0, Math.PI * 2,
        );
        ctx.fill();
    }
}