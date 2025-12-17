import { db } from '../config/db.js';

export const recordEntry = async (req, res) => {
  const { vehicleid } = req.body;

  await db.query(
    "INSERT INTO parkingrecords(entrytime, vehicleid, recorded_by) VALUES (NOW(), ?, ?)",
    [vehicleid, req.user.userid]
  );

  res.json({ message: "Entry recorded" });
};

export const recordExit = async (req, res) => {
  const { recordid } = req.body;

  const [[record]] = await db.query(
    "SELECT * FROM parkingrecords WHERE recordid=?",
    [recordid]
  );

  const entry = new Date(record.entrytime);
  const exit = new Date();

  const hours = Math.ceil((exit - entry) / (1000 * 60 * 60));

  let amount = 1500;
  if (hours > 1) amount += (hours - 1) * 1000;

  await db.query(
    "UPDATE parkingrecords SET exittime=?, totalhours=?, totalamount=? WHERE recordid=?",
    [exit, hours, amount, recordid]
  );

  res.json({ totalhours: hours, totalamount: amount });
};
