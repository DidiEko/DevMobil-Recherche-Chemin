import Circle from './Circle.js';

export default class IslandExplorer extends Circle {
    draw(ctx) {
        ctx.save();

        // Dessine le cercle de base avec la méthode héritée.
        super.draw(ctx);

        const { x, y } = this.position;

        // Cube est légèrement réduit pour tenir dans le cercle.
        const characterScale = this.radius * 0.75;

        ctx.translate(x, y);
        ctx.scale(characterScale, characterScale);

        // Les coordonnées suivantes sont relatives au rayon.
        const ellipse = (x, y, rx, ry, color) => {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
            ctx.fill();
        };

        // Ombre et pieds
        ellipse(0, 1.08, 0.95, 0.2, '#203a3540');
        ellipse(-0.38, 1.02, 0.28, 0.17, '#292b32');
        ellipse(0.38, 1.02, 0.28, 0.17, '#292b32');

        // Ailes bleues
        ellipse(-0.85, 0.4, 0.25, 0.48, '#21a7be');
        ellipse(0.85, 0.4, 0.25, 0.48, '#21a7be');

        // Corps blanc avec contour pour rester visible
        ctx.strokeStyle = '#30343c';
        ctx.lineWidth = 0.08;

        ellipse(0, 0.38, 0.83, 0.67, '#fff8e8');
        ctx.stroke();

        // Pull jaune, découpé dans la silhouette du corps
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(0, 0.38, 0.83, 0.67, 0, 0, Math.PI * 2);
        ctx.clip();

        ctx.fillStyle = '#f5c52b';
        ctx.fillRect(-1, -0.18, 2, 0.95);

        // Pois du pull
        for (const [px, py] of [
            [-0.55, 0.05],
            [0.45, 0.03],
            [-0.08, 0.3],
            [-0.65, 0.52],
            [0.55, 0.48],
            [0.02, 0.72],
        ]) {
            ellipse(px, py, 0.2, 0.12, '#fff3b0');
        }

        ctx.restore();

        // Tête ronde
        ellipse(0, -0.48, 0.94, 0.79, '#303139');

        // Joues blanches
        ellipse(0, -0.02, 0.65, 0.23, '#fff8e8');

        // Yeux blancs et pupilles en croix
        for (const side of [-1, 1]) {
            const eyeX = side * 0.52;

            ellipse(eyeX, -0.56, 0.26, 0.36, '#f5f6ef');

            ctx.strokeStyle = '#303139';
            ctx.lineWidth = 0.105;
            ctx.lineCap = 'round';

            ctx.beginPath();
            ctx.moveTo(eyeX, -0.78);
            ctx.lineTo(eyeX, -0.34);
            ctx.moveTo(eyeX - 0.15, -0.56);
            ctx.lineTo(eyeX + 0.15, -0.56);
            ctx.stroke();
        }

        // Bec
        ellipse(0, -0.17, 0.43, 0.16, '#e99b14');
        ellipse(0, -0.22, 0.43, 0.12, '#ffd23f');

        ctx.restore();
    }
}