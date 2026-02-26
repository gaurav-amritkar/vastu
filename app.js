// Highlight active nav link
(function () {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("active");
  });
})();

// Print-to-PDF button -> opens browser print dialog (user can "Save as PDF")
function printPage() {
  window.print();
}

// Vastu-direction recommendations (simple, designer-friendly mapping)
const VASTU_MAP = {
  "north": {
    element: "Water/Wealth",
    walls: ["Off-white", "Cream", "Soft Green", "Pastel Blue"],
    furniture: ["Light wood (oak/ash)", "Warm grey upholstery", "Cane/rattan accents"],
    accents: ["Soft blue", "Olive", "Brass highlights"]
  },
  "northeast": {
    element: "Water/Spiritual",
    walls: ["White", "Cream", "Very light blue", "Very light yellow"],
    furniture: ["Light wood", "Simple natural finishes"],
    accents: ["Brass/copper decor", "Minimal warm accents"]
  },
  "east": {
    element: "Air/Health",
    walls: ["Off-white", "Cream", "Pastel green", "Light yellow"],
    furniture: ["Light wood", "Neutral fabric"],
    accents: ["Green plants", "Soft mustard"]
  },
  "southeast": {
    element: "Fire",
    walls: ["White", "Light yellow", "Soft peach", "Very light orange"],
    furniture: ["White/light wood cabinets", "Warm neutral dining/kitchen seating"],
    accents: ["Terracotta", "Warm metals (brass)"]
  },
  "south": {
    element: "Fire/Strength",
    walls: ["Warm beige", "Dusty peach", "Soft taupe"],
    furniture: ["Medium wood tones", "Warm upholstery"],
    accents: ["Muted rust", "Chocolate brown"]
  },
  "southwest": {
    element: "Earth/Stability",
    walls: ["Warm beige", "Muted taupe", "Soft coffee brown", "Light chocolate"],
    furniture: ["Dark wood (walnut/mahogany)", "Beige/taupe upholstery"],
    accents: ["Copper", "Earthy textiles"]
  },
  "west": {
    element: "Water/Relaxation",
    walls: ["Soft grey", "Off-white", "Pastel blue", "Muted green"],
    furniture: ["Medium wood", "Grey-beige fabrics"],
    accents: ["Blue accents", "Textured rugs"]
  },
  "northwest": {
    element: "Air/Movement",
    walls: ["White", "Light grey", "Pastel blue", "Very light green"],
    furniture: ["Light/medium wood", "Simple modular storage"],
    accents: ["Silver/chrome", "Soft blues"]
  }
};

// Optional: room-specific tweaks (adds clarity for the user)
const ROOM_TWEAKS = {
  "living": "Keep the base light & welcoming; use darker tones only in accents.",
  "bedroom": "Prefer calmer, grounded tones; avoid harsh contrasts for restful sleep.",
  "kitchen": "Stay in warm lights; avoid heavy dark counters/cabinets if possible.",
  "study": "Use soothing greens/blues to improve focus and reduce fatigue.",
  "puja": "Keep it bright, airy, and minimal; soft whites/yellows work best.",
  "bathroom": "Fresh, clean palette with whites/greys/blues."
};

function byId(id){ return document.getElementById(id); }

function renderRecommendation(directionKey, roomKey){
  const data = VASTU_MAP[directionKey];
  if (!data) return "";

  const tweak = ROOM_TWEAKS[roomKey] || "";
  return `
    <div class="result">
      <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:8px;">
        <span class="badge">Direction: ${directionKey.toUpperCase()}</span>
        <span class="badge">Element: ${data.element}</span>
        ${roomKey ? `<span class="badge">Room: ${roomKey.toUpperCase()}</span>` : ""}
      </div>

      <h4>Recommended Palette</h4>
      <p><strong>Wall colours:</strong> ${data.walls.join(", ")}</p>
      <p><strong>Furniture finishes:</strong> ${data.furniture.join(", ")}</p>
      <p><strong>Accent colours:</strong> ${data.accents.join(", ")}</p>

      ${tweak ? `<p class="kv"><strong>Designer note:</strong> ${tweak}</p>` : ""}
      <p class="kv">Tip: For final confirmation, use a physical swatch/fandeck.</p>
    </div>
  `;
}

function setupDirectionForm(){
  const form = byId("vastuForm");
  if (!form) return;

  const directionEl = byId("direction");
  const roomEl = byId("roomType");
  const output = byId("formOutput");

  function update(){
    const dir = directionEl.value;
    const room = roomEl.value;
    output.innerHTML = renderRecommendation(dir, room);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    update();
  });

  // Live update for convenience
  directionEl.addEventListener("change", update);
  roomEl.addEventListener("change", update);

  // initial render
  update();
}

document.addEventListener("DOMContentLoaded", setupDirectionForm);