import { db } from '../config/db.js';

export const dailyReport = async (req, res) => {
  const [rows] = await db.query(
    "SELECT DATE(entrytime) day, COUNT(*) vehicles, SUM(totalamount) revenue FROM parkingrecords GROUP BY day"
  );
  res.json(rows);
};

export const monthlyReport = async (req, res) => {
  const [rows] = await db.query(
    "SELECT MONTH(entrytime) month, SUM(totalamount) revenue FROM parkingrecords GROUP BY month"
  );
  res.json(rows);
};
