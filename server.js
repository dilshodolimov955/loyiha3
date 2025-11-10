import express from "express";
import { sequelize } from "./config/db.js";

import clientRoutes from "./routes/client.routes.js";
import currencyRoutes from "./routes/currency.routes.js";
import orderRoutes from "./routes/order.routes.js";

const app = express();
app.use(express.json());

app.use("/client", clientRoutes);
app.use("/currency", currencyRoutes);
app.use("/order", orderRoutes);

sequelize
  .sync({ alter: true })
  .then(() => console.log(" Database connected"))
  .catch((err) => console.log(err));

app.listen(3000, () => console.log("Server running on 3000"));
