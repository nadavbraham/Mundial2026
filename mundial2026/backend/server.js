const express = require("express");
const cors = require("cors");
const path = require("path");
const Database = require("better-sqlite3");

const app = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ──
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

// ── Database ──
const db = new Database(process.env.DB_PATH || "./mundial2026.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS games (
    id INTEGER PRIMARY KEY,
    home_key TEXT NOT NULL,
    away_key TEXT NOT NULL,
    home_flag TEXT,
    away_flag TEXT,
    group_name TEXT NOT NULL,
    game_date TEXT,
    status TEXT DEFAULT 'open',
    result_h INTEGER,
    result_a INTEGER
  );

  CREATE TABLE IF NOT EXISTS bets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    game_id INTEGER NOT NULL,
    pick TEXT NOT NULL,
    score_h INTEGER,
    score_a INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, game_id),
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(game_id) REFERENCES games(id)
  );
`);

// ── Seed Games ──
const seedGames = [
  {id:1,hk:"Mexico",ak:"South Africa",hf:"🇲🇽",af:"🇿🇦",group:"A",date:"11 Jun"},
  {id:2,hk:"South Korea",ak:"Czechia",hf:"🇰🇷",af:"🇨🇿",group:"A",date:"11 Jun"},
  {id:3,hk:"Canada",ak:"Bosnia",hf:"🇨🇦",af:"🇧🇦",group:"B",date:"12 Jun"},
  {id:4,hk:"Qatar",ak:"Switzerland",hf:"🇶🇦",af:"🇨🇭",group:"B",date:"13 Jun"},
  {id:5,hk:"Brazil",ak:"Morocco",hf:"🇧🇷",af:"🇲🇦",group:"C",date:"13 Jun"},
  {id:6,hk:"Haiti",ak:"Scotland",hf:"🇭🇹",af:"🏴󠁧󠁢󠁳󠁣󠁴󠁿",group:"C",date:"13 Jun"},
  {id:7,hk:"USA",ak:"Paraguay",hf:"🇺🇸",af:"🇵🇾",group:"D",date:"12 Jun"},
  {id:8,hk:"Australia",ak:"Turkey",hf:"🇦🇺",af:"🇹🇷",group:"D",date:"13 Jun"},
  {id:9,hk:"Germany",ak:"Curaçao",hf:"🇩🇪",af:"🇨🇼",group:"E",date:"14 Jun"},
  {id:10,hk:"Ivory Coast",ak:"Ecuador",hf:"🇨🇮",af:"🇪🇨",group:"E",date:"14 Jun"},
  {id:11,hk:"Netherlands",ak:"Japan",hf:"🇳🇱",af:"🇯🇵",group:"F",date:"14 Jun"},
  {id:12,hk:"Sweden",ak:"Tunisia",hf:"🇸🇪",af:"🇹🇳",group:"F",date:"14 Jun"},
  {id:13,hk:"Belgium",ak:"Egypt",hf:"🇧🇪",af:"🇪🇬",group:"G",date:"15 Jun"},
  {id:14,hk:"Iran",ak:"New Zealand",hf:"🇮🇷",af:"🇳🇿",group:"G",date:"15 Jun"},
  {id:15,hk:"Spain",ak:"Cabo Verde",hf:"🇪🇸",af:"🇨🇻",group:"H",date:"15 Jun"},
  {id:16,hk:"Saudi Arabia",ak:"Uruguay",hf:"🇸🇦",af:"🇺🇾",group:"H",date:"15 Jun"},
  {id:17,hk:"France",ak:"Senegal",hf:"🇫🇷",af:"🇸🇳",group:"I",date:"16 Jun"},
  {id:18,hk:"Iraq",ak:"Norway",hf:"🇮🇶",af:"🇳🇴",group:"I",date:"16 Jun"},
  {id:19,hk:"Argentina",ak:"Algeria",hf:"🇦🇷",af:"🇩🇿",group:"J",date:"16 Jun"},
  {id:20,hk:"Austria",ak:"Jordan",hf:"🇦🇹",af:"🇯🇴",group:"J",date:"16 Jun"},
  {id:21,hk:"Portugal",ak:"DR Congo",hf:"🇵🇹",af:"🇨🇩",group:"K",date:"17 Jun"},
  {id:22,hk:"Uzbekistan",ak:"Colombia",hf:"🇺🇿",af:"🇨🇴",group:"K",date:"17 Jun"},
  {id:23,hk:"England",ak:"Croatia",hf:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",af:"🇭🇷",group:"L",date:"17 Jun"},
  {id:24,hk:"Ghana",ak:"Panama",hf:"🇬🇭",af:"🇵🇦",group:"L",date:"17 Jun"},
];

const insertGame = db.prepare(`INSERT OR IGNORE INTO games (id,home_key,away_key,home_flag,away_flag,group_name,game_date) VALUES (?,?,?,?,?,?,?)`);
seedGames.forEach(g => insertGame.run(g.id, g.hk, g.ak, g.hf, g.af, g.group, g.date));

// ── Scoring Helper ──
function calcPoints(bet, res) {
  if (!res || !bet) return 0;
  const actual = res.h > res.a ? "h" : res.h < res.a ? "a" : "x";
  if (bet.pick !== actual) return 0;
  if (bet.score_h === res.h && bet.score_a === res.a) return 3;
  return 1;
}

// ── API Routes ──

// GET all games
app.get("/api/games", (req, res) => {
  const games = db.prepare("SELECT * FROM games ORDER BY id").all();
  res.json(games.map(g => ({
    id: g.id, homeKey: g.home_key, awayKey: g.away_key,
    hf: g.home_flag, af: g.away_flag, group: g.group_name,
    date: g.game_date, status: g.status,
    result: g.result_h !== null ? { h: g.result_h, a: g.result_a } : null
  })));
});

// POST login / register
app.post("/api/login", (req, res) => {
  const { name } = req.body;
  if (!name || name.trim().length < 1) return res.status(400).json({ error: "Name required" });
  const trimmed = name.trim().slice(0, 30);
  try {
    db.prepare("INSERT OR IGNORE INTO users (name) VALUES (?)").run(trimmed);
    const user = db.prepare("SELECT * FROM users WHERE name = ?").get(trimmed);
    res.json({ id: user.id, name: user.name });
  } catch (e) {
    res.status(500).json({ error: "Login failed" });
  }
});

// GET bets for user
app.get("/api/bets/:userId", (req, res) => {
  const bets = db.prepare("SELECT * FROM bets WHERE user_id = ?").all(req.params.userId);
  res.json(bets);
});

// POST/PUT a bet
app.post("/api/bets", (req, res) => {
  const { userId, gameId, pick, scoreH, scoreA } = req.body;
  const game = db.prepare("SELECT * FROM games WHERE id = ?").get(gameId);
  if (!game) return res.status(404).json({ error: "Game not found" });
  if (game.status === "locked" || game.status === "done") return res.status(400).json({ error: "Game is locked" });

  db.prepare(`
    INSERT INTO bets (user_id, game_id, pick, score_h, score_a)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(user_id, game_id) DO UPDATE SET pick=excluded.pick, score_h=excluded.score_h, score_a=excluded.score_a
  `).run(userId, gameId, pick, scoreH ?? null, scoreA ?? null);
  res.json({ success: true });
});

// DELETE a bet
app.delete("/api/bets/:userId/:gameId", (req, res) => {
  db.prepare("DELETE FROM bets WHERE user_id = ? AND game_id = ?").run(req.params.userId, req.params.gameId);
  res.json({ success: true });
});

// GET leaderboard
app.get("/api/leaderboard", (req, res) => {
  const users = db.prepare("SELECT * FROM users").all();
  const games = db.prepare("SELECT * FROM games").all();
  const allBets = db.prepare("SELECT * FROM bets").all();

  const scores = users.map(u => {
    const userBets = allBets.filter(b => b.user_id === u.id);
    let pts = 0;
    userBets.forEach(bet => {
      const game = games.find(g => g.id === bet.game_id);
      if (game && game.result_h !== null) {
        pts += calcPoints(bet, { h: game.result_h, a: game.result_a });
      }
    });
    return { id: u.id, name: u.name, pts, bets: userBets.length };
  });

  scores.sort((a, b) => b.pts - a.pts);
  res.json(scores);
});

// POST update game result (admin)
app.post("/api/admin/result", (req, res) => {
  const { adminKey, gameId, resultH, resultA } = req.body;
  if (adminKey !== (process.env.ADMIN_KEY || "admin1234")) return res.status(403).json({ error: "Unauthorized" });

  db.prepare("UPDATE games SET result_h = ?, result_a = ?, status = 'done' WHERE id = ?").run(resultH, resultA, gameId);
  res.json({ success: true });
});

// POST lock game (admin)
app.post("/api/admin/lock", (req, res) => {
  const { adminKey, gameId } = req.body;
  if (adminKey !== (process.env.ADMIN_KEY || "admin1234")) return res.status(403).json({ error: "Unauthorized" });
  db.prepare("UPDATE games SET status = 'locked' WHERE id = ?").run(gameId);
  res.json({ success: true });
});

// ── Serve frontend ──
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(PORT, () => {
  console.log(`✅ Mundial 2026 server running on port ${PORT}`);
});
