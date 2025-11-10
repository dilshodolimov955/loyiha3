import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const CurrencyType = sequelize.define("currency_type", {
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
});
