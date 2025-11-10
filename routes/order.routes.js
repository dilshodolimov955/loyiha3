import express from "express";
import { Order } from "../models/Order.js";
import { Client } from "../models/Client.js";
import { CurrencyType } from "../models/CurrencyType.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const data = await Order.create(req.body);
  res.send(data);
});

router.get("/", async (req, res) => {
  const data = await Order.findAll({
    include: [Client, CurrencyType],
  });
  res.send(data);
});

router.put("/:id", async (req, res) => {
  const update = await Order.update(req.body, {
    where: { id: req.params.id },
  });
  res.send({ message: "Order updated", update });
});

router.delete("/:id", async (req, res) => {
  await Order.destroy({ where: { id: req.params.id } });
  res.send({ message: "Order deleted" });
});

export default router;
