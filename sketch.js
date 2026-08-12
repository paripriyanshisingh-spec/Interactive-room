let computerClicked = false;
let heart = false;
let music = false;
let note = false;
let word = false;
let roomImg;
let roomImgDark;
let textbubbles;
let coffeeHeart;
let transition = 0;
function preload() {
  roomImg = loadImage("LightRoom.jpg");
  roomImgDark = loadImage("darkRoom.jpg");
  textbubbles = loadImage("textbubbles.png");
  coffeeHeart = loadImage("coffeeHeart.gif");
  HozierMusic = loadImage("hozier.png");
  StickyNotes = loadImage("stickynotes.png");
  words = loadImage("words.png");
}

function setup() {
  createCanvas(600, 600);
}

function mousePressed() {
  if (mouseX > 277 && mouseX < 325 && mouseY > 240 && mouseY < 270) {
    computerClicked = !computerClicked;
  }
  if (mouseX > 368 && mouseX < 394 && mouseY > 247 && mouseY < 277) {
    heart = !heart;
  }

  if (mouseX > 228 && mouseX < 268 && mouseY > 256 && mouseY < 288) {
    music = !music;
  }
  if (mouseX > 284 && mouseX < 316 && mouseY > 55 && mouseY < 82) {
    note = !note;
  }
  if (mouseX > 167 && mouseX < 224 && mouseY > 206 && mouseY < 269) {
    word = !word;
  }
}

function draw() {
  image(roomImgDark, 0, 0, width, height);
  let progress = map(mouseY, height, 0, 0, 1);
  progress = constrain(progress, 0, 1);
  let alpha = map(progress, 0, 0.5, 0, 255);
  alpha = constrain(alpha, 0, 255);

  tint(255, alpha);
  image(roomImg, 0, 0, width, height);
  noTint();

  text(mouseX + ", " + mouseY, mouseX, mouseY);

  if (computerClicked) {
    image(textbubbles, 0, 0, width, height);
  }

  if (heart) {
    image(coffeeHeart, 0, 0, width, height);
  }

  if (music) {
    image(HozierMusic, 0, 0, width, height);
  }

  if (note) {
    image(StickyNotes, 0, 0, width, height);
  }

  if (word) {
    image(words, 0, 0, width, height);
  }
}
