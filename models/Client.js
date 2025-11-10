import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Client = sequelize.define("client", {
  full_name: { type: DataTypes.STRING, allowNull: false },
  phone_number: { type: DataTypes.STRING, allowNull: false },
  address: { type: DataTypes.STRING },
  location: { type: DataTypes.STRING },
  email: { type: DataTypes.STRING },
});
