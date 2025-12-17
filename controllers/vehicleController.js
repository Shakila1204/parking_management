import { db } from '../config/db.js';

export const addVehicle = async (req, res) => {
  const { platenumber, vehicletype } = req.body;

  await db.query(
    "INSERT INTO vehicles(platenumber, vehicletype, userid) VALUES (?,?,?)",
    [platenumber, vehicletype, req.user.userid]
  );

  res.json({ message: "Vehicle added" });
};
