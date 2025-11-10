
import express from "express";
import { Client } from "../models/Client.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const client = await Client.create(req.body);
  res.send(client);
});

router.get("/", async (req, res) => {
  const clients = await Client.findAll();
  res.send(clients);
});

router.put("/:id", async (req, res) => {
  const updated = await Client.update(req.body, {
    where: { id: req.params.id },
  });
  res.send({ message: "Client updated", updated });
});

router.delete("/:id", async (req, res) => {
  await Client.destroy({ where: { id: req.params.id } });
  res.send({ message: "Client deleted" });
});

export default router;
