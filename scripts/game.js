// Snakes & Ladders for a GitHub profile README. No dependencies.
// Env: ISSUE_USER, ISSUE_TITLE (from the workflow). Run with no env to just re-render.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const STATE_FILE = path.join(ROOT, "state.json");
const README = path.join(ROOT, "README.md");
const REPLY_FILE = path.join(ROOT, ".reply.txt");

const LADDERS = { 4: 14, 9: 31, 20: 38, 28: 84, 40: 59, 51: 67, 63: 81, 71: 91 };
const SNAKES = { 17: 7, 54: 34, 62: 19, 64: 60, 87: 24, 93: 73, 95: 75, 99: 78 };
const REPO = process.env.GITHUB_REPOSITORY || "USERNAME/USERNAME";
const MAX_RECENT = 10;

const load = () =>
  fs.existsSync(STATE_FILE)
    ? JSON.parse(fs.readFileSync(STATE_FILE, "utf8"))
    : { players: {}, recent: [], wins: {} };

function roll(state, user) {
  const from = state.players[user] ?? 0;
  const dice = 1 + Math.floor(Math.random() * 6);
  let pos = from + dice;
  let note = "";
  if (pos > 100) {
    pos = from;
    note = "needs an exact roll to land on 100, stays put";
  } else if (LADDERS[pos]) {
    note = `climbed a ladder ${pos} -> ${LADDERS[pos]}`;
    pos = LADDERS[pos];
  } else if (SNAKES[pos]) {
    note = `bitten by a snake ${pos} -> ${SNAKES[pos]}`;
    pos = SNAKES[pos];
  }
  let line = `@${user} rolled a ${dice}`;
  if (pos === 100) {
    state.wins[user] = (state.wins[user] || 0) + 1;
    delete state.players[user];
    line += " and reached 100. Winner! Board reset for them.";
  } else {
    state.players[user] = pos;
    line += note ? `, ${note}` : `, moved ${from} -> ${pos}`;
    if (note.startsWith("climbed") || note.startsWith("bitten")) line += ` (now on ${pos})`;
  }
  state.recent.unshift(line);
  state.recent = state.recent.slice(0, MAX_RECENT);
  return line;
}

function boardMarkdown(state) {
  const byPos = {};
  for (const [u, p] of Object.entries(state.players)) (byPos[p] ||= []).push(u);
  const cell = (n) => {
    let s = String(n);
    if (n === 100) s = "🏆 100";
    else if (LADDERS[n]) s = `🪜 ${n}→${LADDERS[n]}`;
    else if (SNAKES[n]) s = `🐍 ${n}→${SNAKES[n]}`;
    if (byPos[n]) s += ` ♟️${byPos[n].length > 1 ? "×" + byPos[n].length : ""}`;
    return s;
  };
  const rows = [];
  for (let r = 9; r >= 0; r--) {
    const cells = [];
    for (let c = 0; c < 10; c++) {
      const n = r % 2 === 0 ? r * 10 + c + 1 : r * 10 + (10 - c);
      cells.push(cell(n));
    }
    rows.push(`| ${cells.join(" | ")} |`);
  }
  return ["|" + " |".repeat(10), "|" + " :-: |".repeat(10), ...rows].join("\n");
}

function render(state) {
  const issue = `https://github.com/${REPO}/issues/new?title=${encodeURIComponent("snakes: roll")}&body=${encodeURIComponent("Just click 'Submit new issue' to roll the dice.")}`;
  const players = Object.entries(state.players).sort((a, b) => b[1] - a[1]);
  const wins = Object.entries(state.wins).sort((a, b) => b[1] - a[1]);
  const out = [
    "## 🎲 Snakes & Ladders",
    "",
    "Everyone shares this board. Click the link, submit the prefilled issue, and a GitHub Action rolls the dice for you and updates this page.",
    "",
    `### [🎲 Roll the dice](${issue})`,
    "",
    boardMarkdown(state),
    "",
    "♟️ = a player is here, 🪜 = ladder, 🐍 = snake. Reach 100 with an exact roll to win.",
    "",
    "**Players**",
    "",
    players.length ? players.map(([u, p]) => `- [@${u}](https://github.com/${u}): square ${p}`).join("\n") : "- No one is playing yet. Be the first!",
    "",
    "**Recent moves**",
    "",
    state.recent.length ? state.recent.map((l) => `- ${l}`).join("\n") : "- None yet",
    "",
    "**Winners**",
    "",
    wins.length ? wins.map(([u, w]) => `- [@${u}](https://github.com/${u}): ${w}`).join("\n") : "- None yet",
  ].join("\n");
  const block = `<!-- SNAKES:START -->\n${out}\n<!-- SNAKES:END -->`;
  let readme = fs.existsSync(README) ? fs.readFileSync(README, "utf8") : "";
  const re = /<!-- SNAKES:START -->[\s\S]*?<!-- SNAKES:END -->/;
  readme = re.test(readme) ? readme.replace(re, () => block) : readme.trimEnd() + "\n\n" + block + "\n";
  fs.writeFileSync(README, readme);
}

const state = load();
const user = process.env.ISSUE_USER;
const title = (process.env.ISSUE_TITLE || "").trim().toLowerCase();
let reply = "";
if (user && title === "snakes: roll") {
  if (!/^[A-Za-z0-9-]+(\[bot\])?$/.test(user)) throw new Error("bad user");
  reply = roll(state, user);
} else if (user) {
  reply = "Unknown command. Use the Roll the dice link in the README.";
}
fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + "\n");
render(state);
if (reply) fs.writeFileSync(REPLY_FILE, reply);
console.log(reply || "rendered");
