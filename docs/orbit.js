// The game previews are framed to show the phone screen inside each original asset.
const projects = [
  {
    slug: "waraqlens",
    name: "WaraqLens",
    category: "Plant care",
    detail: "Check three leaves with the camera, rate each one and compare the results in your plant’s journal.",
    alt: "A bilingual garden listing basil and mint.",
    link: "https://apps.apple.com/us/app/waraqlens-plant-care/id6780795394",
    action: "View on the App Store",
  },
  {
    slug: "trailqueue",
    name: "TrailQueue",
    category: "Swift demo",
    detail: "Retry an offline field note after losing the server reply. The simulated server keeps a single copy.",
    alt: "A lost reply leaves one pending observation in the offline journal.",
    link: "https://github.com/MahranBayed/TrailQueue",
    action: "Explore the Swift code",
    symbol: "peaks",
  },
  {
    slug: "nahllens",
    name: "NahlLens",
    category: "Beekeeping",
    detail: "Review possible Varroa mites on a hive frame with on-device vision. Save the scan offline and sync it later.",
    alt: "A bilingual hive dashboard prompts the beekeeper to create an apiary.",
    link: "https://apps.apple.com/us/app/nahllens-varroa-scanner/id6780807278",
    action: "View on the App Store",
  },
  {
    slug: "ostazz",
    name: "Ostazz",
    category: "Education",
    detail: "I contributed to teacher and student dashboards, assignment reviews and Arabic layouts.",
    alt: "Arabic course requests for French language classes, listed by date.",
  },
  {
    slug: "taxi-helper",
    name: "Taxi Helper",
    category: "Rider app",
    detail: "Choose a pickup point on the map, then request a taxi now or book a ride for later.",
    alt: "A city map above the Request Taxi and Book Later buttons.",
  },
  {
    slug: "release-check",
    name: "Release Check",
    category: "SwiftUI demo",
    detail: "Switch a release checklist between English and Arabic without losing completed steps.",
    alt: "The right-to-left checklist shows three of five steps complete.",
    link: "https://github.com/MahranBayed/MahranBayed/tree/main/ReleaseCheck",
    action: "Explore the SwiftUI code",
    symbol: "check",
  },
  {
    slug: "taxi-helper-driver",
    name: "Taxi Helper Driver",
    category: "Driver app",
    detail: "The driver edition of Taxi Helper pairs with the passenger app.",
    alt: "The driver app’s yellow cab emblem on its launch screen.",
    format: "jpg",
    symbol: "steering-wheel",
  },
  {
    slug: "kidzooon",
    name: "Kidzooon",
    category: "Family learning",
    detail: "I built child-friendly learning screens and interactions that help young readers follow their progress.",
    alt: "A sky-blue launch screen with the Kidzooon logo and Arabic title.",
  },
  {
    slug: "reading-bubbles",
    name: "Reading Bubbles",
    detail: "Listen to an Arabic letter and find it among six floating bubbles.",
    alt: "Six Arabic letters in bubbles on an underwater screen.",
    crop: [122, 18.5],
  },
  {
    slug: "bubble-math",
    name: "Math Bubbles",
    detail: "Count bubbles with Pip the sea turtle and choose the matching number.",
    alt: "Pip the turtle floats above a bubble and three possible answers.",
    crop: [119, 16.4],
  },
  {
    slug: "bubble-voyagers",
    name: "Bubble Voyagers",
    detail: "Aim a raindrop at the flowers to wake the Sky Whale.",
    alt: "Three flowers bloom on the back of a flying blue whale.",
    crop: [132, 27.1],
  },
  {
    slug: "sound-bubbles",
    name: "Sound Bubbles",
    detail: "Blow or tap to make musical bubbles. The bigger the bubble, the lower the note.",
    alt: "Musical soap bubbles above a touch control for making more bubbles.",
    crop: [100, 0],
  },
  {
    slug: "bubble-detectives",
    name: "Bubble Detectives",
    detail: "Move a magnifying bubble through the garden to solve the mystery of a missing kite.",
    alt: "A magnifying bubble highlights a clue between two trees.",
    crop: [126, 21.8],
  },
  {
    slug: "bubble-wheels",
    name: "Career Bubbles",
    detail: "Choose a helper and a vehicle, then drive through the village collecting bubbles for fuel.",
    alt: "A village map above a choice of eight helpers and four vehicles.",
    crop: [126, 22.5],
  },
  {
    slug: "noorani-bubbles",
    name: "Noorani Bubbles",
    detail: "Explore Arabic letters and vowel marks by matching a card to the right bubble.",
    alt: "An Arabic letter on a flashcard and three colorful bubbles.",
    crop: [128, 23.2],
  },
  {
    slug: "cliptrace",
    name: "ClipTrace",
    category: "Video search",
    detail: "Search a greenhouse video for a soil reading or watering time, then jump to the frame that shows it.",
    alt: "ClipTrace finds the 32 percent soil moisture reading eight seconds into a video.",
    link: "./playground/#cliptrace",
    action: "Search the video",
    symbol: "video",
    format: "webp",
  },
  {
    slug: "sprinttriage",
    name: "SprintTriage",
    category: "Sprint planning",
    detail: "See why two VoiceOver reports can outweigh six dark mode requests. Change the time available to plan the fix.",
    alt: "A three-day plan to restore VoiceOver access to the Continue button.",
    link: "./playground/#sprinttriage",
    action: "Plan a sprint",
    format: "webp",
  },
  {
    slug: "releasecheckagent",
    name: "ReleaseCheckAgent",
    category: "Release review",
    detail: "All five manual checks passed, but a retry saved a note twice. Compare two builds before deciding whether to ship.",
    alt: "Release Check recommends holding build 42 because it found four notes instead of three.",
    link: "./playground/#releasecheckagent",
    action: "Compare builds",
    format: "webp",
  },
  {
    slug: "buildfootprint",
    name: "BuildFootprint",
    category: "macOS storage",
    detail: "Follow a 7.7 GB increase in a sample Mac scan through Simulator, Xcode and Git worktrees.",
    alt: "A sample Mac storage scan showing 6.8 GB of growth in Simulator poster snapshots.",
    link: "./playground/#buildfootprint",
    action: "Explore a sample scan",
    symbol: "storage",
    format: "webp",
  },
];

const preview = document.getElementById("preview");
const icons = document.querySelector(".icons");
const title = document.getElementById("projectName");
const leftCount = Math.ceil(projects.length / 2);

// Place the first items down the left arc and the rest up the right arc.
const buttons = projects.map((project, index) => {
  const button = document.createElement("button");
  const left = index < leftCount;
  const fraction = left ? index / (leftCount - 1)
    : (projects.length - 1 - index) / (projects.length - leftCount - 1);
  const x = 23 - 14 * Math.sin(fraction * Math.PI);
  button.style.left = (left ? x : 100 - x) + "%";
  button.style.top = (5 + 90 * fraction) + "%";
  button.type = "button";
  button.setAttribute("aria-label", project.name);
  button.title = project.name;
  if (project.symbol) {
    button.className = project.symbol;
  } else {
    const icon = document.createElement("img");
    icon.src = "images/" + project.slug + (project.crop || project.format === "webp" ? ".webp" : ".png");
    icon.alt = "";
    button.append(icon);
  }
  button.addEventListener("click", () => selectProject(index));
  button.addEventListener("keydown", (event) => {
    const next = {
      ArrowRight: index + 1, ArrowDown: index + 1,
      ArrowLeft: index - 1, ArrowUp: index - 1,
      Home: 0, End: projects.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = (next + projects.length) % projects.length;
    buttons[target].focus();
    selectProject(target);
  });
  icons.append(button);
  return button;
});

function selectProject(index) {
  const { name, slug, alt, crop, detail, link, action, category, format } = projects[index];
  for (const [i, button] of buttons.entries()) {
    button.setAttribute("aria-pressed", String(index === i));
  }

  const file = "images/" + slug + "-screen." + (format || (crop ? "webp" : "png"));
  preview.src = file;
  preview.alt = alt;
  preview.style.width = (crop?.[0] ?? 100) + "%";
  preview.style.top = -(crop?.[1] ?? 0) + "%";
  // Older phones and Swift previews have different proportions. Show them in full.
  preview.closest(".phone").classList.toggle("desktop", slug === "buildfootprint");
  const fit = ["trailqueue", "release-check", "buildfootprint"].includes(slug) || slug.startsWith("taxi-helper");
  preview.parentElement.classList.toggle("fit", fit);
  preview.parentElement.classList.toggle("has-island", slug === "bubble-detectives");

  title.textContent = name;
  document.getElementById("detail").textContent = detail;
  document.getElementById("category").textContent = category || "Bubble Family";
  document.getElementById("position").textContent = String(index + 1).padStart(2, "0") + " / " + projects.length;
  document.getElementById("linkLabel").textContent = action || (crop ? "View game details" : "View full screenshot");
  document.getElementById("projectLink").href = link || (crop ? "https://mahranbayed.com/apps/#" + slug : file);
}

// README links can open a specific app without adding a separate page.
function showLinkedProject() {
  const index = projects.findIndex(project => project.slug === location.hash.slice(1));
  selectProject(index < 0 ? 0 : index);
}
window.addEventListener("hashchange", showLinkedProject);
showLinkedProject();
