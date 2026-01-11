const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const gameOverEl = document.getElementById('gameOver');
const finalScoreEl = document.getElementById('finalScore');
const restartButton = document.getElementById('restartButton');

const penguinSprite = new Image();
penguinSprite.src = 'https://pngimg.com/uploads/penguin/penguin_PNG4.png';


const penguinSprite = new Image();
penguinSprite.src = 'https://pngimg.com/uploads/penguin/penguin_PNG4.png';


let score = 0;
let highscore = 0;
let isGameOver = false;

canvas.width = 400;
canvas.height = 600;

const player = {
  x: canvas.width / 2 - 25,
  y: canvas.height - 50,
  width: 50,
  height: 50,
  speed: 5,
  dx: 0,
  dy: 0,
  gravity: 0.2,
  jumpStrength: -7,
  isJumping: false,
};

const platforms = [];
const platformWidth = 100;
const platformHeight = 20;

function createPlatforms() {
  let y = canvas.height - 50;
  for (let i = 0; i < 10; i++) {
    const x = Math.random() * (canvas.width - platformWidth);
    platforms.push({ x, y, width: platformWidth, height: platformHeight });
    y -= 80;
  }
}

function drawPlayer() {
  ctx.drawImage(penguinSprite, player.x, player.y, player.width, player.height);
}

function drawPlatforms() {
  ctx.fillStyle = '#fff';
  platforms.forEach(platform => {
    ctx.beginPath();
    ctx.moveTo(platform.x + 10, platform.y);
    ctx.lineTo(platform.x + platform.width - 10, platform.y);
    ctx.arcTo(platform.x + platform.width, platform.y, platform.x + platform.width, platform.y + 10, 10);
    ctx.lineTo(platform.x + platform.width, platform.y + platform.height - 10);
    ctx.arcTo(platform.x + platform.width, platform.y + platform.height, platform.x + platform.width - 10, platform.y + platform.height, 10);
    ctx.lineTo(platform.x + 10, platform.y + platform.height);
    ctx.arcTo(platform.x, platform.y + platform.height, platform.x, platform.y + platform.height - 10, 10);
    ctx.lineTo(platform.x, platform.y + 10);
    ctx.arcTo(platform.x, platform.y, platform.x + 10, platform.y, 10);
    ctx.closePath();
    ctx.fill();
  });
}

function updatePlayer() {
  player.dy += player.gravity;
  player.y += player.dy;
  player.x += player.dx;

  if (player.x < 0) {
    player.x = 0;
  }
  if (player.x + player.width > canvas.width) {
    player.x = canvas.width - player.width;
  }
}

function collisionDetection() {
  platforms.forEach(platform => {
    if (
      player.dy > 0 &&
      player.y + player.height > platform.y &&
      player.y < platform.y + platform.height &&
      player.x + player.width > platform.x &&
      player.x < platform.x + platform.width
    ) {
      player.dy = player.jumpStrength;
      player.isJumping = true;
    }
  });
}

function updatePlatforms() {
  if (player.y < canvas.height / 2) {
    const scrollSpeed = player.dy;
    platforms.forEach(platform => {
      platform.y -= scrollSpeed;
    });
    score++;
    scoreEl.textContent = `Score: ${score}`;

    platforms.forEach((platform, index) => {
      if (platform.y > canvas.height) {
        platforms.splice(index, 1);
        const newY = platforms[platforms.length - 1].y - 80;
        const newX = Math.random() * (canvas.width - platformWidth);
        platforms.push({ x: newX, y: newY, width: platformWidth, height: platformHeight });
      }
    });
  }
}

function checkGameOver() {
  if (player.y > canvas.height) {
    isGameOver = true;
    gameOverEl.style.display = 'block';
    finalScoreEl.textContent = score;
    if (score > highscore) {
      highscore = score;
    }
  }
}

function gameLoop() {
  if (isGameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawPlayer();
  drawPlatforms();
  updatePlayer();
  collisionDetection();
  updatePlatforms();
  checkGameOver();

  requestAnimationFrame(gameLoop);
}

function restartGame() {
  isGameOver = false;
  score = 0;
  scoreEl.textContent = 'Score: 0';
  gameOverEl.style.display = 'none';
  player.x = canvas.width / 2 - 25;
  player.y = canvas.height - 50;
  player.dy = 0;
  platforms.length = 0;
  createPlatforms();
  gameLoop();
}

function handleKeyDown(e) {
  if (e.key === 'ArrowLeft') {
    player.dx = -player.speed;
  }
  if (e.key === 'ArrowRight') {
    player.dx = player.speed;
  }
}

function handleKeyUp(e) {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    player.dx = 0;
  }
}

function handleTouchMove(e) {
  const touchX = e.touches[0].clientX;
  player.x = touchX - player.width / 2;
}

document.addEventListener('keydown', handleKeyDown);
document.addEventListener('keyup', handleKeyUp);
document.addEventListener('touchmove', handleTouchMove);
restartButton.addEventListener('click', restartGame);

createPlatforms();
gameLoop();