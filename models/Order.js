import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import { Client } from "./Client.js";
import { CurrencyType } from "./CurrencyType.js";

export const Order = sequelize.define("order", {
  order_unique_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4 },
  product_link: { type: DataTypes.STRING },
  quantity: { type: DataTypes.INTEGER },
  summa: { type: DataTypes.DECIMAL },
  truck: { type: DataTypes.STRING },
  description: { type: DataTypes.TEXT },
});

// Relations
Client.hasMany(Order, { foreignKey: "client_id" });
Order.belongsTo(Client, { foreignKey: "client_id" });

CurrencyType.hasMany(Order, { foreignKey: "currency_type_id" });
Order.belongsTo(CurrencyType, { foreignKey: "currency_type_id" });

