const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Investe rodando");
});

app.post("/login", (req, res) => {
  const { telefone, senha } = req.body;
  res.json({
    token: "token_" + Date.now(),
    telefone,
    saldo: 10
  });
});

app.listen(process.env.PORT || 3000, () =>
  console.log("Servidor online")
);
