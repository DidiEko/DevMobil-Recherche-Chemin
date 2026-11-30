import IslandExplorer from './class/IslandExplorer.js';
import Vector2D from './class/Vector2D.js';
import AutomatonWithPathfinding from './class/AutomatonWithPathfinding.js';
import Tweens from './class/Tweens.js';
import PathFollower from './class/PathFollower.js';
import SceneRenderer from './class/SceneRenderer.js';
import PointerController from './class/PointerController.js';

const canvas = document.querySelector('#stage');
const status = document.querySelector('#status');
const newTerrainButton = document.querySelector('#new-terrain');

// Le petit côté permet aussi de reconnaître un téléphone en paysage.
const isCompact = Math.min(
    window.innerWidth,
    window.innerHeight,
) <= 600;

const isPortrait = window.innerHeight > window.innerWidth;

const shortSide = isCompact ? 15 : 20;
const longSide = isCompact ? 20 : 30;

const stage = new AutomatonWithPathfinding({
    rows: isPortrait ? longSide : shortSide,
    cols: isPortrait ? shortSide : longSide,
});

canvas.style.setProperty(
    '--grid-ratio',
    stage.cols / stage.rows,
);

const tweens = new Tweens();

function generateTerrain() {
    let freeCells = [];

    do {
        stage.generate(0.65, 8);
        freeCells = stage.getFreeCells();
    } while (freeCells.length === 0);

    stage.initFlowMap();

    return freeCells[Math.floor(Math.random() * freeCells.length)];
}

const startingCell = generateTerrain();

const circle = new IslandExplorer({
    position: new Vector2D(stage.cellToPosition(startingCell)),
    radius: stage.cellSize * 0.3,
    color: '#fff4d6',
});

const renderer = new SceneRenderer({
    canvas,
    stage,
    circle,
});

const follower = new PathFollower({
    circle,
    stage,
    tweens,
    cell: startingCell,
    speed: 0.15,
});

let destination = null;
let destinationReachable = false;

follower.onArrival = () => {
    status.textContent = 'Arrivé ! Choisissez une nouvelle destination.';
    newTerrainButton.disabled = false;
    resizeCanvas();
};

function resizeCanvas() {
    const portrait = window.innerHeight > window.innerWidth;
    const transposed = portrait !== (stage.rows > stage.cols);
    const previousSize = stage.cellSize;

    if (transposed) {
        stage.transpose();

        if (destination !== null) {
            destination = {
                row: destination.col,
                col: destination.row,
            };
        }
    }

    canvas.style.setProperty(
        '--grid-ratio',
        stage.cols / stage.rows,
    );

    canvas.width = Math.max(1, canvas.clientWidth);
    canvas.height = Math.max(1, canvas.clientHeight);

    stage.cellSize = Math.min(
        canvas.width / stage.cols,
        canvas.height / stage.rows,
    );

    follower.resize(previousSize, transposed);
    circle.radius = stage.cellSize * 0.3;

    draw();
}

function draw() {
    renderer.draw(
        destination,
        destinationReachable,
        follower.cell,
    );
}

function selectDestination(cell) {
    if (follower.isMoving) return;

    destination = cell;
    stage.flowFieldTo(cell.row, cell.col);

    destinationReachable =
        stage.flowMap[follower.cell.row][follower.cell.col] !== null;

    if (!destinationReachable) {
        status.textContent = 'Cette destination est inaccessible.';
        return;
    }

    if (
        cell.row === follower.cell.row &&
        cell.col === follower.cell.col
    ) {
        status.textContent = 'Le cercle est déjà à destination.';
        return;
    }

    status.textContent = 'Déplacement en cours…';
    newTerrainButton.disabled = true;
    follower.start();
}

function resetTerrain() {
    if (follower.isMoving) return;

    tweens.deleteAll();

    follower.cell = generateTerrain();
    destination = null;
    destinationReachable = false;

    status.textContent = 'Nouveau terrain : choisissez une case libre.';

    resizeCanvas();
}

newTerrainButton.addEventListener('click', resetTerrain);

new PointerController({
    canvas,
    stage,
    onSelect: selectDestination,
});

const canvasResizeObserver = new ResizeObserver(() => {
    resizeCanvas();
});

canvasResizeObserver.observe(canvas);
window.addEventListener('resize', resizeCanvas);

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        window.MainLoop.stop();
    } else {
        window.MainLoop.resetFrameDelta();
        window.MainLoop.start();
    }
});

resizeCanvas();

window.MainLoop
    .setUpdate(dt => tweens.update(dt))
    .setDraw(draw)
    .setEnd((fps, panic) => {
        if (panic) window.MainLoop.resetFrameDelta();
    })
    .start();