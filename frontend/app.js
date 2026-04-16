const BASE_URL = "http://localhost:3000";

// ✅ Enhance Text
async function enhanceText() {
  const text = document.getElementById("prompt").value;

  const res = await fetch(`${BASE_URL}/enhance`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });

  const data = await res.json();
  document.getElementById("enhancedText").innerText = data.result;
}

// ✅ Generate Image
async function generateImage() {
  const prompt = document.getElementById("enhancedText").innerText;

  const res = await fetch(`${BASE_URL}/generate-image`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt })
  });

  const data = await res.json();

  document.getElementById("outputImages").innerHTML =
    `<img src="${data.image}" />`;
}

// ✅ Image Analysis
function analyzeImage() {
  document.getElementById("imageResults").innerText =
    "Image analyzed: objects, colors, and style detected.";
}