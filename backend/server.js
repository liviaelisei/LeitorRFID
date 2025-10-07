const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());


// Conecta no banco SQLite
const db = new sqlite3.Database("./rfid.db", (err) => {
  if (err) {
    console.error("Erro ao abrir banco:", err.message);
  } else {
    console.log("Banco conectado com sucesso!");
  }
});

// Endpoint para salvar leitura (POST /rfid)
app.post("/rfid", (req, res) => {
  const { cardId } = req.body;

  if (!cardId) {
    return res.status(400).json({ error: "cardId é obrigatório" });
  }

  const query = "INSERT INTO leituras (card_id, datahora) VALUES (?, datetime('now'))";
  db.run(query, [cardId], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, id: this.lastID });
  });
});

// Endpoint para listar últimas leituras (GET /leituras)
app.get("/leituras", (req, res) => {
  const query = "SELECT * FROM leituras ORDER BY datahora DESC LIMIT 20";
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Inicia o servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


