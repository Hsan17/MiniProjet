const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// Connexion MongoDB (simple)
mongoose.connect("mongodb://127.0.0.1:27017/miniprojet", {
})
.then(() => console.log("MongoDB connecté"))
.catch(err => console.error(err));

// Utilisateur fictif (pour test simple)
const users = [
  {
    email: "user@test.com",
    password: "1234",
    role: "USER"
  },
  {
    email: "admin@test.com",
    password: "admin123",
    role: "ADMIN"
  }
];

// Endpoint POST /login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Identifiants invalides" });
  }

  if (user.role === "USER") {
    return res.json({ message: "Bienvenue utilisateur" });
  }

  if (user.role === "ADMIN") {
    return res.json({ message: "Bienvenue administrateur" });
  }
});

// Lancer le serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});
