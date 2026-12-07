var mugNote = 'The tea goes cold before I finish the problem set. Every time.';
var plantNote = 'It leans toward the window. I turn it on Sundays and it forgets by Tuesday.';
var cardNote = 'Line 2 at rush hour: forty minutes of other people\'s elbows and one good song.';
var emptyNote = 'Something belongs here. It isn\'t online. It\'s sealed in a box.';

var canvas = document.getElementById('scene');
var ctx = canvas.getContext('2d');
var noteText = document.getElementById('note');
var toggleButton = document.getElementById('toggle');

canvas.width = 800;
canvas.height = 500;

var glassX = 60;
var glassY = 40;
var glassW = 680;
var glassH = 430;
var bottom = glassY + glassH;

var night = false;
var hour = new Date().getHours();
if (hour >= 18 || hour < 6) {
  night = true;
}
updateButton();

var backHeights = [150, 200, 120, 230, 170, 140, 210, 180, 130, 220, 160, 190, 140, 200, 170];
var frontHeights = [100, 160, 220, 130, 180, 110, 250, 150, 200, 120, 170, 240, 140, 190, 130];

var starX = [];
var starY = [];
for (var i = 0; i < 60; i++) {
  starX.push(glassX + Math.random() * glassW);
  starY.push(glassY + Math.random() * 200);
}

var rainX = [];
var rainY = [];
for (var r = 0; r < 90; r++) {
  rainX.push(glassX + Math.random() * glassW);
  rainY.push(glassY + Math.random() * glassH);
}

var trainX = glassX - 200;

var fog = document.createElement('canvas');
fog.width = glassW;
fog.height = glassH;
var fogCtx = fog.getContext('2d');
fogCtx.fillStyle = '#dee5f0';
fogCtx.fillRect(0, 0, glassW, glassH);

var lastX = -1;
var lastY = -1;
var hasWiped = false;

function wipeFog(x, y) {
  fogCtx.globalCompositeOperation = 'destination-out';
  fogCtx.lineWidth = 50;
  fogCtx.lineCap = 'round';
  fogCtx.beginPath();
  if (lastX < 0) {
    fogCtx.moveTo(x - glassX, y - glassY);
  } else {
    fogCtx.moveTo(lastX - glassX, lastY - glassY);
  }
  fogCtx.lineTo(x - glassX, y - glassY);
  fogCtx.stroke();
  fogCtx.globalCompositeOperation = 'source-over';
  lastX = x;
  lastY = y;

  if (!hasWiped) {
    hasWiped = true;
    noteText.textContent = 'Now click the sun or moon, or the things on the sill.';
  }
}

function growFog() {
  fogCtx.globalAlpha = 0.02;
  fogCtx.fillRect(0, 0, glassW, glassH);
  fogCtx.globalAlpha = 1;
}

function drawSky() {
  if (night) {
    ctx.fillStyle = '#141a45';
  } else {
    ctx.fillStyle = '#9fd0f5';
  }
  ctx.fillRect(glassX, glassY, glassW, glassH);

  if (night) {
    ctx.fillStyle = 'white';
    for (var i = 0; i < starX.length; i++) {
      ctx.fillRect(starX[i], starY[i], 2, 2);
    }
    ctx.fillStyle = '#f5f0d7';
    ctx.beginPath();
    ctx.arc(604, 115, 20, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#ffe680';
    ctx.beginPath();
    ctx.arc(604, 115, 24, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBuildings() {
  if (night) {
    ctx.fillStyle = '#232a5c';
  } else {
    ctx.fillStyle = '#9aaac8';
  }
  for (var i = 0; i < 15; i++) {
    ctx.fillRect(glassX + i * 45, bottom - backHeights[i], 40, backHeights[i]);
  }

  if (night) {
    ctx.fillStyle = '#0f1236';
  } else {
    ctx.fillStyle = '#5d6f93';
  }
  for (var j = 0; j < 15; j++) {
    ctx.fillRect(glassX + 20 + j * 45, bottom - frontHeights[j], 35, frontHeights[j]);
  }

  if (night) {
    ctx.fillStyle = '#ffd66e';
    for (var k = 0; k < 15; k++) {
      var bx = glassX + 20 + k * 45;
      for (var wy = bottom - frontHeights[k] + 12; wy < bottom - 10; wy += 20) {
        for (var wx = bx + 7; wx < bx + 28; wx += 12) {
          if ((k + Math.round(wx) + Math.round(wy)) % 3 == 0) {
            ctx.fillRect(wx, wy, 4, 6);
          }
        }
      }
    }
  }

  if (night) {
    ctx.fillStyle = '#ff78aa';
  } else {
    ctx.fillStyle = '#4b5878';
  }
  ctx.fillRect(458, bottom - 330, 6, 330);
  ctx.beginPath();
  ctx.arc(461, bottom - 190, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(461, bottom - 300, 13, 0, Math.PI * 2);
  ctx.fill();
}

function drawTrain() {
  ctx.save();
  ctx.beginPath();
  ctx.rect(glassX, glassY, glassW, glassH);
  ctx.clip();

  var trackY = bottom - 70;

  if (night) {
    ctx.fillStyle = '#05061a';
  } else {
    ctx.fillStyle = '#3d4863';
  }
  ctx.fillRect(glassX, trackY, glassW, 5);

  ctx.fillStyle = '#e6e8f0';
  ctx.fillRect(trainX, trackY - 18, 180, 18);
  ctx.fillStyle = '#d94f6a';
  ctx.fillRect(trainX, trackY - 7, 180, 3);

  if (night) {
    ctx.fillStyle = '#ffe08c';
  } else {
    ctx.fillStyle = '#5a6a8a';
  }
  for (var i = 0; i < 9; i++) {
    ctx.fillRect(trainX + 8 + i * 19, trackY - 15, 11, 6);
  }

  ctx.restore();
}

function drawRain() {
  if (!night) {
    return;
  }
  ctx.strokeStyle = 'rgba(200, 215, 255, 0.35)';
  ctx.lineWidth = 1;
  for (var i = 0; i < rainX.length; i++) {
    ctx.beginPath();
    ctx.moveTo(rainX[i], rainY[i]);
    ctx.lineTo(rainX[i] - 2, rainY[i] + 12);
    ctx.stroke();
  }
}

function moveThings() {
  trainX = trainX + 1.5;
  if (trainX > glassX + glassW + 20) {
    trainX = glassX - 200;
  }
  for (var i = 0; i < rainY.length; i++) {
    rainY[i] = rainY[i] + 7;
    if (rainY[i] > bottom) {
      rainY[i] = glassY;
      rainX[i] = glassX + Math.random() * glassW;
    }
  }
}

function drawFrame() {
  ctx.strokeStyle = '#2a2a36';
  ctx.lineWidth = 24;
  ctx.strokeRect(glassX - 12, glassY - 12, glassW + 24, glassH + 24);
  ctx.fillStyle = '#2a2a36';
  ctx.fillRect(glassX + glassW / 2 - 3, glassY, 6, glassH);
}

function drawSill() {
  ctx.fillStyle = '#b8a38a';
  ctx.fillRect(glassX - 34, bottom, glassW + 68, 26);
  ctx.fillStyle = '#d2bfa6';
  ctx.fillRect(glassX - 34, bottom, glassW + 68, 4);

  ctx.fillStyle = '#f4f0e8';
  ctx.fillRect(140, 432, 40, 38);
  ctx.strokeStyle = '#5a4a3a';
  ctx.lineWidth = 2;
  ctx.strokeRect(140, 432, 40, 38);
  ctx.beginPath();
  ctx.arc(181, 450, 10, -1.2, 1.2);
  ctx.stroke();
  ctx.fillStyle = '#b4763c';
  ctx.fillRect(142, 434, 36, 5);

  ctx.fillStyle = '#c0714e';
  ctx.fillRect(262, 440, 40, 30);
  ctx.fillStyle = '#5e9a4c';
  ctx.beginPath();
  ctx.ellipse(270, 424, 9, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(293, 422, 9, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(282, 410, 9, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#4a7bd0';
  ctx.fillRect(380, 462, 76, 8);
  ctx.fillStyle = 'white';
  ctx.fillRect(386, 465, 14, 2);

  ctx.strokeStyle = 'white';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 5]);
  ctx.strokeRect(596, 420, 88, 50);
  ctx.setLineDash([]);
  ctx.fillStyle = 'white';
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('?', 640, 446);
}

var frameCount = 0;

function draw() {
  frameCount++;
  if (frameCount % 10 == 0) {
    growFog();
  }
  moveThings();

  ctx.fillStyle = '#25273b';
  ctx.fillRect(0, 0, 800, 500);

  drawSky();
  drawBuildings();
  drawTrain();
  drawRain();

  ctx.globalAlpha = 0.9;
  ctx.drawImage(fog, glassX, glassY);
  ctx.globalAlpha = 1;

  drawFrame();
  drawSill();

  requestAnimationFrame(draw);
}
draw();

function updateButton() {
  if (night) {
    toggleButton.textContent = 'Switch to day';
  } else {
    toggleButton.textContent = 'Switch to night';
  }
}

function toggleDayNight() {
  night = !night;
  updateButton();
  if (night) {
    noteText.textContent = 'The lights come on across the street, and it starts to rain.';
  } else {
    noteText.textContent = 'Morning comes to the window.';
  }
}

function showNote(name) {
  if (name == 'mug') {
    noteText.textContent = mugNote;
  } else if (name == 'plant') {
    noteText.textContent = plantNote;
  } else if (name == 'card') {
    noteText.textContent = cardNote;
  } else if (name == 'empty') {
    noteText.textContent = emptyNote;
  }
}

function mouseX(event) {
  var box = canvas.getBoundingClientRect();
  return (event.clientX - box.left) * 800 / box.width;
}
function mouseY(event) {
  var box = canvas.getBoundingClientRect();
  return (event.clientY - box.top) * 500 / box.height;
}

function inside(x, y, left, top, width, height) {
  return x > left && x < left + width && y > top && y < top + height;
}

function onSunMoon(x, y) {
  var dx = x - 604;
  var dy = y - 115;
  return Math.sqrt(dx * dx + dy * dy) < 36;
}

canvas.addEventListener('pointermove', function (event) {
  var x = mouseX(event);
  var y = mouseY(event);

  if (onSunMoon(x, y) || inside(x, y, 132, 418, 60, 54) || inside(x, y, 250, 400, 70, 72) ||
      inside(x, y, 372, 452, 92, 22) || inside(x, y, 590, 414, 100, 58)) {
    canvas.style.cursor = 'pointer';
  } else {
    canvas.style.cursor = 'crosshair';
  }

  if (inside(x, y, glassX, glassY, glassW, glassH)) {
    wipeFog(x, y);
  } else {
    lastX = -1;
  }
});

canvas.addEventListener('pointerleave', function () {
  lastX = -1;
});

canvas.addEventListener('click', function (event) {
  var x = mouseX(event);
  var y = mouseY(event);

  if (onSunMoon(x, y)) {
    toggleDayNight();
  } else if (inside(x, y, 132, 418, 60, 54)) {
    showNote('mug');
  } else if (inside(x, y, 250, 400, 70, 72)) {
    showNote('plant');
  } else if (inside(x, y, 372, 452, 92, 22)) {
    showNote('card');
  } else if (inside(x, y, 590, 414, 100, 58)) {
    showNote('empty');
  }
});
