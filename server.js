const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

let items = [];
let idCounter = 1;

app.post("/items", (req, res) => {
  const item = {
    id: idCounter++,
    name: req.body.name,
    email: req.body.email,
    location: req.body.location,
    skill: req.body.skill
  };
  items.push(item);
  res.json(item);
});

// READ
app.get("/items", (req, res) => {
  res.json(items);
});

// UPDATE
app.put("/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).send("Item not found");
  item.name = req.body.name;
  item.email = req.body.email;
  item.location = req.body.location;
  item.skill = req.body.skill;
  res.json(item);
});

// DELETE
app.delete("/items/:id", (req, res) => {
  items = items.filter(i => i.id !== parseInt(req.params.id));
  res.sendStatus(200);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
