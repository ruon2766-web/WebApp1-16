const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const imageNames = ['アスタリス','イラスト tora2','イラスト zenmaru']

const game = {
  counter: 0,
  backGrounds: [],
  bgm1: new Audio('bgm/fieldSong.mp3'),
  bgm2: new Audio('bgm/jump.mp3'),
  enemys: [],
  enemyCountdown: 0,
  image: {},
  score: 0,
  state: 'loading',
  timer: null
};
game.bgm1.loop = true

let imageLoadCounter = 0
for (const imageName of imageNames) {
  const imagePath = `Image/${imageName}.png`
  game.image[imageName] = new Image()
  game.image[imageName].src = imagePath
  game.image[imageName].onload = () => {
    imageLoadCounter += 1
    if (imageLoadCounter === imageNames.length) {
      console.log(imageName)
      init()
    }
  }
}

function init() {
  game.counter    = 0;
  game.enemys     = [];
  game.enemyCountdown = 0;
  game.score      = 0;
  game.state = 'init';
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  createAstarisk();
  drawAstarisk();
  createBackGround();
  drawBackGrounds();
  ctx.fillStyle = 'black';
  ctx.font = 'bold 60px serif';
  ctx.fillText('Press Space key', 60, 150);
  ctx.fillText('to start.', 150, 230);
}

function start() {
  game.state = 'gaming'
  game.bgm1.play()
  game.timer = setInterval(ticker, 30)
}

function ticker() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (game.counter % 10 === 0) {
    createBackGround();
  }
  createEnemys();
  moveBackGrounds();
  moveAstarisk();
  moveEnemys();
  drawBackGrounds();
  drawAstarisk();
  drawEnemys();
  drawScore();
  hitCheck();
  game.score += 1;
  game.counter = (game.counter + 1) % 1000000;
  game.enemyCountdown -= 1;
}

function createAstarisk() {
  game.astarisk = {
    x: 50,
    y: canvas.height - 50,
    moveY : 0,
    width : 100,
    height : 100,
    image : game.image['アスタリス']
  }
}

function createBackGround() {
  game.backGrounds = []
  for (let x = 0; x <= canvas.width; x += 200) {
    game.backGrounds.push({
      x: x,
      y: canvas.height,
      width: 200,
      moveX: -20,
    })
  }
}

function createtigar(createX) {
  game.enemys.push({
    x: createX,
    y: canvas.height - 50,
    width: 100,
    height: 100,
    moveX: -10,
    image: game.image['イラスト tora2']
  })
}

function createrobot() {
  const robotY = Math.random() * (300 - 100) + 150;
  game.enemys.push({
    x: canvas.width + 50,
    y: robotY,
    width: 100,
    height: 100,
    moveX: -15,
    image: game.image['イラスト zenmaru']
  })
}

function createEnemys() {
  if (game.enemyCountdown === 0) {
    game.enemyCountdown = 60 - Math.floor(game.score / 100)
    if (game.enemyCountdown <= 30)
      game.enemyCountdown = 30
    switch(Math.floor(Math.random() * 3)) {
      case 0:
        createtigar(canvas.width + 50)
        break
        case 1:
          createtigar(canvas.width + 50)
          createtigar(canvas.width + 50 * 3)
          break
          case 2:
            createrobot()
            break
    }
  }
}

function moveBackGrounds() {
  for (const backGround of game.backGrounds) {
    backGround.x += backGround.moveX
  }
}

function moveAstarisk() {
  game.astarisk.y += game.astarisk.moveY
  if (game.astarisk.y >= canvas.height - game.astarisk.height / 2) {
    game.astarisk.y = canvas.height - game.astarisk.height / 2
    game.astarisk.moveY = 0
  } else {
    game.astarisk.moveY += 3
  }
}

function moveEnemys() {
  for (const enemy of game.enemys) {
    enemy.x += enemy.moveX
  }
  game.enemys = game.enemys.filter(enemy => enemy.x > -50)
}

function drawBackGrounds() {
  ctx.fillStyle = 'sienna'
  for (const backGround of game.backGrounds) {
    ctx.fillRect(backGround.x, backGround.y -5, backGround.width, 5)
    ctx.fillRect(backGround.x + 20, backGround.y -10, backGround.width -40, 5)
    ctx.fillRect(backGround.x + 50, backGround.y -15, backGround.width -100, 5)
  }
}

function drawAstarisk() {
  ctx.drawImage(
    game.astarisk.image, 
    game.astarisk.x - game.astarisk.width / 2, 
    game.astarisk.y - game.astarisk.height / 2,
    100,
    100
  );
}

function drawEnemys() {
  for (const enemy of game.enemys) {
    ctx.drawImage(
    enemy.image, 
    enemy.x - enemy.width / 2, 
    enemy.y - enemy.height / 2,
    100,
    100
  );
  }
}

function drawScore() {
  ctx.fillStyle = 'black'
  ctx.font = '24px serif'
  ctx.fillText(`score:${game.score}`, 0, 30)
}

function hitCheck() {
  for (const enemy of game.enemys) {
    if 
    (
      Math.abs(game.astarisk.x - enemy.x) < game.astarisk.width * 0.6 / 2 + enemy.width  * 0.7 / 2 &&
      Math.abs(game.astarisk.y - enemy.y) < game.astarisk.height * 0.4 / 2 + enemy.height  * 0.7 /2
    ) {
      game.state = 'gameover'
      game.bgm1.pause()
      ctx.fillStyle = 'black'
      ctx.font = 'bold 100px serif'
      ctx.fillText(`Game Over!`, 150, 200)
      clearInterval(game.timer)
    }
  }
}

document.onkeydown = (e) => {
  if (e.code === 'Space' && game.state === 'init') {
    start()
  }
  if (e.key === ' ' && game.astarisk.moveY === 0) {
    game.astarisk.moveY = -41
    game.bgm2.play()
  }
  if (e.code === 'Enter' && game.state === 'gameover') {
    init()
  }
}