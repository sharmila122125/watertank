function solve() {
  const input = document.getElementById("inputArray").value;
  const height = input.split(",").map(Number);

  const n = height.length;
  const leftMax = Array(n);
  const rightMax = Array(n);
  let totalWater = 0;

  // Left max
  leftMax[0] = height[0];
  for (let i = 1; i < n; i++) {
    leftMax[i] = Math.max(leftMax[i - 1], height[i]);
  }

  // Right max
  rightMax[n - 1] = height[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    rightMax[i] = Math.max(rightMax[i + 1], height[i]);
  }

  const waterAt = [];
  for (let i = 0; i < n; i++) {
    const water = Math.max(0, Math.min(leftMax[i], rightMax[i]) - height[i]);
    waterAt.push(water);
    totalWater += water;
  }

  document.getElementById("result").innerText =
    `Total Water Stored: ${totalWater} Units`;

  drawSVG(height, waterAt);
}

function drawSVG(blocks, water) {
  const svg = document.getElementById("svgCanvas");
  svg.innerHTML = "";

  const blockWidth = 40;
  const unitHeight = 20;
  const maxHeight = Math.max(...blocks, ...water.map((w, i) => w + blocks[i]));

  svg.setAttribute("height", maxHeight * unitHeight + 20);

  blocks.forEach((h, i) => {
    // Draw blocks (yellow)
    for (let j = 0; j < h; j++) {
      drawRect(
        svg,
        i * blockWidth,
        (maxHeight - j - 1) * unitHeight,
        blockWidth,
        unitHeight,
        "#facc15"
      );
    }

    // Draw water (blue)
    for (let j = h; j < h + water[i]; j++) {
      drawRect(
        svg,
        i * blockWidth,
        (maxHeight - j - 1) * unitHeight,
        blockWidth,
        unitHeight,
        "#38bdf8"
      );
    }
  });
}

function drawRect(svg, x, y, w, h, color) {
  const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect.setAttribute("x", x);
  rect.setAttribute("y", y);
  rect.setAttribute("width", w);
  rect.setAttribute("height", h);
  rect.setAttribute("fill", color);
  rect.setAttribute("stroke", "#000");
  svg.appendChild(rect);
}
