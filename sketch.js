let noiseScale = 0.01;
let t = 0;
let timeScale = 1;
let updateEvery = 2;

let colors = [
  "#2d5a9b",
  "#e1c3df"
];

let myCanvas;

function setup() {
  myCanvas = createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
}

function draw() {
  if (frameCount % updateEvery === 0) {
    redrawBG();
    t += timeScale;
  }
}

function redrawBG() {
  loadPixels();

  let numBands = 16;

  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {

      let n = noise(
        x * noiseScale,
        y * noiseScale,
        t
      );

      let band = int(n * numBands);
      let col = color(colors[band % colors.length]);

      let idx = 4 * (x + y * width);
      pixels[idx + 0] = red(col);
      pixels[idx + 1] = green(col);
      pixels[idx + 2] = blue(col);
      pixels[idx + 3] = 255;
    }
  }

  updatePixels();
}

function mousePressed() {
  let d = 200;
  
  let img = get(mouseX, mouseY, d, d);
  
  let mask = createGraphics(d, d);
  mask.ellipse(d/2, d/2, d, d);
  
  img.mask(mask);
  img.save('button.png');
}
