// Coordinates in the photo are always relative to an 800px square. Extra space
// on the code layer lets the characters scatter beyond the silhouette.
const size = 800;
const inset = 160;
const width = size + 2 * inset;
const height = size + inset / 2;
const symbols = "01{}<>+=/[]#*&%$01()~:;_";
const fragments = [
  "async () => {", "0x1F", "return", "{}", "0 1 1 0", "null", "</>", "await",
  "=>", "const", "0101", "...", "fn()", "0x00", "import", "&&", "[i]", "01", "++",
];

function randomSequence() {
  let seed = 321;
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

// Distance from the transparent edge drives a narrow highlight on the hair
// and jacket. Use the cutout's own alpha for coverage, without shrinking it.
function distanceToEdge(pixels: Uint8ClampedArray) {
  const distance = new Float32Array(size * size);
  for (let i = 0; i < distance.length; i++) {
    if (pixels[i * 4 + 3] < 128) continue;
    distance[i] = Math.min(
      1 + (distance[i - 1] ?? 0), 1 + (distance[i - size] ?? 0),
      1.414 + (distance[i - size - 1] ?? 0), 1.414 + (distance[i - size + 1] ?? 0),
    );
  }
  for (let i = distance.length - 1; i >= 0; i--) {
    distance[i] = Math.min(
      distance[i], 1 + (distance[i + 1] ?? 0), 1 + (distance[i + size] ?? 0),
      1.414 + (distance[i + size - 1] ?? 0), 1.414 + (distance[i + size + 1] ?? 0),
    );
  }
  return distance;
}

// The canvas and the static SVG clip share the same outline, traced clockwise
// in the original photo’s 800×800 coordinates.
export const portraitOutline = [
  // Left temple, crown and the small part above the right temple
  "M248 210 C246 190 232 171 240 140 Q245 128 253 111",
  "C270 90 278 76 296 68 Q309 63 326 53 Q336 48 355 44",
  "C372 36 408 33 430 39 L449 43 C481 46 511 99 485 125",
  "Q503 127 507 133 C511 141 509 163 513 180 Q517 197 515 216",
  // Temple, right ear, earlobe and jaw
  "Q516 229 511 250 C524 244 533 247 532 261",
  "L531 281 C531 289 526 292 524 299 Q520 315 523 322",
  "C531 336 525 344 512 333 C510 361 505 386 487 405",
  // Raised collar and right sleeve
  "C501 411 523 438 547 455 Q560 462 574 474 Q582 481 574 483",
  "Q564 482 536 502 C555 506 564 523 599 533 Q620 541 632 550",
  "C653 549 660 556 663 574 Q669 581 685 595 Q695 607 700 624",
  "C708 640 727 659 723 692 Q733 722 730 735 Q747 736 752 769",
  "Q755 790 765 800 H58",
  // Left sleeve, shoulder and collar
  "C54 767 56 727 55 698 Q52 657 61 627 L70 596",
  "Q78 568 95 557 C103 554 108 554 114 547 L171 506",
  "Q184 495 204 486 Q221 479 224 476 C229 469 236 465 247 463",
  "C251 462 251 456 256 454 Q262 450 263 442",
  "C265 435 277 432 279 422 Q278 413 281 401 C282 394 275 387 284 376",
  // Follow the cheek into the small notch beneath the left earlobe.
  "Q280 358 277 340 Q275 339 273 341 C267 350 258 349 260 338",
  "C264 325 255 312 247 300 C242 293 243 283 242 272",
  "C241 260 248 257 261 263 C255 252 251 234 248 210 Z",
].join(" ");

function luminance(pixels: Uint8ClampedArray, offset: number) {
  return (pixels[offset] * 0.28 + pixels[offset + 1] * 0.55 + pixels[offset + 2] * 0.17) / 255;
}

function renderPhoto(context: CanvasRenderingContext2D, source: HTMLImageElement) {
  context.clearRect(0, 0, size, size);
  context.save();
  context.clip(new Path2D(portraitOutline));
  context.drawImage(source, 0, 0, size, size);
  context.restore();
  const frame = context.getImageData(0, 0, size, size);
  const pixels = frame.data;
  const distance = distanceToEdge(pixels);
  const light = new Float32Array(size * size);
  const random = randomSequence();
  for (let i = 0; i < light.length; i++) {
    const j = i * 4;
    const x = i % size;
    const y = Math.floor(i / size);
    if (!pixels[j + 3]) continue;

    let luma = luminance(pixels, j);
    // At the hairline the pale backdrop shows through individual strands.
    // Convert that brightness to partial coverage before adding rim light.
    if (y < 258 && distance[i] < 6) {
      const coverage = clamp((0.86 - luma) / 0.63);
      pixels[j + 3] *= coverage;
      luma = Math.min(luma, 0.23);
    }
    const alpha = pixels[j + 3] / 255;
    const tone = Math.pow(luma, 1.23) * 1.1;
    const rim = Math.exp(-0.12 * distance[i]);
    if (alpha > 0.45) light[i] = alpha * clamp(tone + rim * 0.42);
    const illumination = 1.04 - 0.55 * clamp((x - 320) / 225) - 0.3 * clamp((y - 370) / 220);
    const gray = 7 + 249 * clamp(tone * illumination + rim * 0.18 * (1 - tone)) + (random() - 0.5) * 8;
    pixels[j] = gray * 1.02;
    pixels[j + 1] = gray;
    pixels[j + 2] = gray * 0.98;
  }
  context.putImageData(frame, 0, 0);
  return light;
}

function renderCode(context: CanvasRenderingContext2D, light: Float32Array) {
  const random = randomSequence();
  context.setTransform(2, 0, 0, 2, inset * 2, inset);
  context.clearRect(-inset, -inset / 2, width, height);
  context.textAlign = "center";
  context.textBaseline = "middle";

  // Smaller cells carry the detail around the eyes and frames of the glasses.
  for (let y = 0; y < size; y += 6) {
    const start = Math.floor(random() * 4);
    const stripe = random();
    for (let x = start; x < size; x += 4) {
      const value = light[y * size + x];
      if (!value) continue;
      const bright = clamp(value * 1.22 + (random() - 0.52) * 0.25 - 0.055);
      const intensity = bright ** 0.82;
      if (random() > 0.56 + intensity) continue;
      const symbol = symbols[Math.floor(random() * symbols.length)];
      const white = random() < 0.075 || stripe > 0.93;
      const heat = Math.round(255 * bright);
      const tint = white ? 225 : 65 + 118 * bright ** 2;
      context.fillStyle = `rgba(255,${tint},${white ? 195 : 25 + bright * 75},${0.19 + 0.81 * intensity})`;
      context.font = `${bright > 0.4 ? 700 : 500} 7px monospace`;
      context.fillText(symbol, x, y);
      context.fillStyle = `rgba(255,${heat * 0.4},15,${0.27 * bright})`;
      context.fillRect(x - 2, y - 3, 4, 6);
    }
  }

  context.textAlign = "left";
  // Let rows unravel into tokens, pixels, and short scan lines.
  for (let y = 32; y < 760; y += 4) {
    let edge = 799;
    while (edge > 0 && !light[y * size + edge]) edge--;
    if (!edge) continue;
    const length = 60 + random() * 260;
    for (let d = 0; d < length; d += 4 + random() * 6) {
      const fade = 1 - d / length;
      if (random() > fade * 0.61) continue;
      context.fillStyle = random() > 0.15 ? "#ff641d" : "#ffe2ca";
      context.globalAlpha = (0.15 + random() * 0.8) * fade;
      const x = edge + d;
      if (random() < 0.38) {
        context.font = `${6 + Math.round(random() * 6)}px monospace`;
        context.fillText(symbols[Math.floor(random() * symbols.length)], x, y);
      } else {
        const w = random() ** 4 * 55;
        context.fillRect(x, y, 1 + w, w > 12 ? 0.7 : 1 + random() * 2);
      }
    }
  }
  context.globalAlpha = 1;
}

function animate(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) {
  const random = randomSequence();
  const particles = Array.from({ length: 390 }, (_, i) => ({
    x: 390 + random() * 490,
    y: 14 + random() * 676,
    period: 4 + random() * 12,
    phase: random(),
    length: random() ** 6 * 38,
    text: i % 6 === 0 ? fragments[i % fragments.length] : "",
    size: 9 + Math.floor(random() * 4),
  }));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let last = -100;
  let visible = false;
  let px = -1000;
  let py = -1000;
  const move = (event: PointerEvent) => {
    if (reduced.matches || event.pointerType === "touch") return;
    const box = canvas.getBoundingClientRect();
    px = (event.clientX - box.left) * width / box.width - inset;
    py = (event.clientY - box.top) * height / box.height - inset / 2;
    // Sweep the boundary between photo and code toward the pointer.
    const shift = (0.5 - clamp((px - 200) / 400)) * 9;
    canvas.parentElement?.style.setProperty("--sweep", `${shift.toFixed(2)}%`);
  };
  const leave = () => {
    px = py = -1000;
    canvas.parentElement?.style.removeProperty("--sweep");
  };

  context.setTransform(1, 0, 0, 1, inset, inset / 2);
  function draw(now: number) {
    if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
    if (now - last < 32 && now !== 0) return;
    last = now;
    context.clearRect(-inset, -inset / 2, width, height);
    for (const particle of particles) {
      const t = (now * 0.001 / particle.period + particle.phase) % 1;
      const dx = particle.x + 85 * t - px;
      const dy = particle.y - 18 * t - py;
      const force = 0.8 * Math.max(0, 1 - (dx * dx + dy * dy) / 20000);
      const x = px + dx * (1 + force);
      const y = py + dy * (1 + force);
      context.fillStyle = particle.phase > 0.84 ? "#ffe4c8" : "#ff6c24";
      context.globalAlpha = clamp(Math.sin(Math.PI * t) * (0.2 + particle.phase * 0.68) + force);
      if (particle.text) {
        context.font = `${particle.size}px monospace`;
        context.fillText(particle.text, x, y);
      } else {
        context.fillRect(x, y, 1.5 + particle.length, particle.length < 1 ? 2 : 1);
      }
    }
  }
  const play = () => {
    cancelAnimationFrame(frame);
    if (reduced.matches) leave();
    if (visible) draw(0);
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  });
  observer.observe(canvas);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", leave);
  reduced.addEventListener("change", play);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", leave);
    reduced.removeEventListener("change", play);
  };
}

export function mountPortrait(source: HTMLImageElement, photo: HTMLCanvasElement,
  code: HTMLCanvasElement, particles: HTMLCanvasElement) {
  const portrait = photo.getContext("2d", { willReadFrequently: true });
  const characters = code.getContext("2d");
  const sparks = particles.getContext("2d");
  if (!portrait || !characters || !sparks) return;
  renderCode(characters, renderPhoto(portrait, source));
  return animate(particles, sparks);
}
