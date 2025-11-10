import express from "express";
import { CurrencyType } from "../models/CurrencyType.js";

const router = express.Router();
router.post("/", async (req, res) => {
  const data = await CurrencyType.create(req.body);
  res.send(data);
});

router.get("/", async (req, res) => {
  const data = await CurrencyType.findAll();
  res.send(data);
});

router.put("/:id", async (req, res) => {
  const update = await CurrencyType.update(req.body, {
    where: { id: req.params.id },
  });
  res.send({ message: "Updated", update });
});

router.delete("/:id", async (req, res) => {
  await CurrencyType.destroy({ where: { id: req.params.id } });
  res.send({ message: "Deleted" });
});

export default router;
