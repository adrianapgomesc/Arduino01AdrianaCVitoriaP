const canvas = document.querySelector("#game");
const context = canvas.getContext("2d");
const overlay = document.querySelector("#overlay");
const overlayTitle = document.querySelector("#overlay-title");
const overlayMessage = document.querySelector("#overlay-message");
const startButton = document.querySelector("#start-button");
const connectButton = document.querySelector("#connect-button");
const disconnectButton = document.querySelector("#disconnect-button");
const connectionStatus = document.querySelector("#connection-status");

const width = canvas.width;
const height = canvas.height;
const groundHeight = 58;
const bird = { x: 118, y: height / 2, radius: 14, velocity: 0 };
const pipes = [];
const pipeWidth = 68;
const gapHeight = 164;
const gravity = 0.38;
const flapVelocity = -7.2;

let gameState = "ready";
let score = 0;
let frame = 0;
let serialPort = null;
let serialPortOpen = false;
let serialReader = null;
let stopSerial = false;

function resetGame() {
  bird.y = height / 2;
  bird.velocity = 0;
  pipes.length = 0;
  score = 0;
  frame = 0;
}

function startGame() {
  resetGame();
  gameState = "playing";
  overlay.hidden = true;
  flap();
}

function flap() {
  if (gameState === "ready" || gameState === "gameover") {
    startGame();
    return;
  }

  bird.velocity = flapVelocity;
}

function endGame() {
  if (gameState !== "playing") {
    return;
  }

  gameState = "gameover";
  overlayTitle.textContent = "Game over";
  overlayMessage.textContent = `Score: ${score}. Move your hand close to the sensor or press Space to try again.`;
  startButton.textContent = "Play again";
  overlay.hidden = false;
}

function addPipe() {
  const margin = 96;
  const gapY = margin + Math.random() * (height - groundHeight - margin * 2);
  pipes.push({ x: width, gapY, scored: false });
}

function collidesWithPipe(pipe) {
  const overlapsX =
    bird.x + bird.radius > pipe.x &&
    bird.x - bird.radius < pipe.x + pipeWidth;

  if (!overlapsX) {
    return false;
  }

  return (
    bird.y - bird.radius < pipe.gapY - gapHeight / 2 ||
    bird.y + bird.radius > pipe.gapY + gapHeight / 2
  );
}

function updateGame() {
  if (gameState !== "playing") {
    return;
  }

  frame += 1;
  bird.velocity += gravity;
  bird.y += bird.velocity;

  if (frame % 105 === 1) {
    addPipe();
  }

  for (const pipe of pipes) {
    pipe.x -= 2.5;

    if (!pipe.scored && pipe.x + pipeWidth < bird.x) {
      pipe.scored = true;
      score += 1;
    }

    if (collidesWithPipe(pipe)) {
      endGame();
    }
  }

  while (pipes.length > 0 && pipes[0].x + pipeWidth < 0) {
    pipes.shift();
  }

  if (bird.y - bird.radius < 0 || bird.y + bird.radius > height - groundHeight) {
    endGame();
  }
}

function drawBackground() {
  context.fillStyle = "#8bd4e8";
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#c9edf0";
  context.fillRect(40, 100, 54, 13);
  context.fillRect(27, 113, 80, 11);
  context.fillRect(320, 170, 72, 12);
  context.fillRect(300, 182, 104, 11);

  context.fillStyle = "#a9dfbf";
  context.fillRect(0, height - groundHeight - 36, width, 36);
  context.fillStyle = "#73bb8d";
  context.fillRect(0, height - groundHeight - 17, width, 17);
  context.fillStyle = "#e8d69b";
  context.fillRect(0, height - groundHeight, width, groundHeight);

  const groundOffset = gameState === "playing" ? (frame * 2.5) % 28 : 0;
  context.fillStyle = "#c4ab70";
  for (let x = -groundOffset; x < width; x += 28) {
    context.fillRect(x, height - groundHeight + 13, 14, 4);
    context.fillRect(x + 10, height - groundHeight + 35, 12, 4);
  }
}

function drawPipes() {
  for (const pipe of pipes) {
    const gapTop = pipe.gapY - gapHeight / 2;
    const gapBottom = pipe.gapY + gapHeight / 2;

    context.fillStyle = "#45a85c";
    context.fillRect(pipe.x, 0, pipeWidth, gapTop);
    context.fillRect(pipe.x, gapBottom, pipeWidth, height - groundHeight - gapBottom);

    context.fillStyle = "#2f8248";
    context.fillRect(pipe.x + pipeWidth - 10, 0, 10, gapTop);
    context.fillRect(pipe.x + pipeWidth - 10, gapBottom, 10, height - groundHeight - gapBottom);
    context.fillStyle = "#62c36b";
    context.fillRect(pipe.x - 5, gapTop - 18, pipeWidth + 5, 18);
    context.fillRect(pipe.x - 5, gapBottom, pipeWidth + 5, 18);
  }
}

function drawBird() {
  const tilt = Math.max(-0.45, Math.min(0.7, bird.velocity * 0.06));
  context.save();
  context.translate(bird.x, bird.y);
  context.rotate(tilt);

  context.fillStyle = "#f6c75c";
  context.fillRect(-14, -11, 26, 22);
  context.fillStyle = "#e9a83b";
  context.fillRect(-10, 7, 18, 5);
  context.fillStyle = "#fff";
  context.fillRect(4, -8, 8, 8);
  context.fillStyle = "#193744";
  context.fillRect(8, -6, 3, 4);
  context.fillStyle = "#ee7758";
  context.fillRect(10, 1, 13, 5);
  context.restore();
}

function drawScore() {
  context.textAlign = "center";
  context.font = "bold 44px 'Trebuchet MS', Arial, sans-serif";
  context.lineWidth = 5;
  context.strokeStyle = "#193744";
  context.fillStyle = "#fff";
  context.strokeText(String(score), width / 2, 62);
  context.fillText(String(score), width / 2, 62);
}

function draw() {
  updateGame();
  drawBackground();
  drawPipes();
  drawBird();
  drawScore();
  requestAnimationFrame(draw);
}

function handleSerialLine(line) {
  if (line.trim() === "FLAP") {
    flap();
  }
}

async function connectArduino() {
  if (!("serial" in navigator)) {
    connectionStatus.textContent = "Use Chrome or Edge on localhost";
    return;
  }

  stopSerial = false;
  connectButton.disabled = true;

  try {
    serialPort = await navigator.serial.requestPort();
    await serialPort.open({ baudRate: 9600 });
    serialPortOpen = true;
    connectionStatus.textContent = "Arduino connected — make a flap gesture";
    disconnectButton.hidden = false;

    const decoder = new TextDecoder();
    let buffer = "";
    serialReader = serialPort.readable.getReader();

    while (!stopSerial) {
      const { value, done } = await serialReader.read();
      if (done) {
        break;
      }

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop();
      for (const line of lines) {
        handleSerialLine(line);
      }
    }
  } catch (error) {
    if (error.name === "NotFoundError") {
      connectionStatus.textContent = "No Arduino port selected";
    } else {
      connectionStatus.textContent = `Serial error: ${error.message}`;
    }
  } finally {
    if (serialReader) {
      serialReader.releaseLock();
      serialReader = null;
    }
    if (serialPort && serialPortOpen) {
      try {
        await serialPort.close();
      } catch (error) {
        connectionStatus.textContent = `Could not close serial port: ${error.message}`;
      }
    }
    serialPort = null;
    serialPortOpen = false;
    connectButton.disabled = false;
    disconnectButton.hidden = true;
    if (connectionStatus.textContent.startsWith("Arduino connected")) {
      connectionStatus.textContent = "Arduino disconnected";
    }
  }
}

async function disconnectArduino() {
  stopSerial = true;
  if (serialReader) {
    await serialReader.cancel();
  }
}

startButton.addEventListener("click", startGame);
connectButton.addEventListener("click", connectArduino);
disconnectButton.addEventListener("click", disconnectArduino);
canvas.addEventListener("pointerdown", flap);

window.addEventListener("keydown", (event) => {
  if (event.code === "Space" && !event.repeat) {
    event.preventDefault();
    flap();
  }
});

draw();
