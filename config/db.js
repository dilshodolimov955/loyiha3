import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("cargo_db", "root", "MeningParolim", {
  host: "localhost",
  dialect: "mysql",
  logging: false, 
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log(" Database connected successfully!");
  } catch (error) {
    console.error(" Unable to connect to the database:", error);
  }
})();
