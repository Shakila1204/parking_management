import { db } from '../config/db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
  const { fullname, phone, password, role } = req.body;
  const hash = bcrypt.hashSync(password, 10);

  await db.query(
    "INSERT INTO users(fullname, phone, password, role) VALUES (?,?,?,?)",
    [fullname, phone, hash, role]
  );

  res.json({ message: "User registered" });
};

export const login = async (req, res) => {
  const { phone, password } = req.body;
  const [[user]] = await db.query("SELECT * FROM users WHERE phone=?", [phone]);

  if (!user || !bcrypt.compareSync(password, user.password))
    return res.status(401).json({ message: "Invalid login" });

  const token = jwt.sign(
    { userid: user.userid, role: user.role },
    process.env.JWT_SECRET
  );

  res.json({ token });
};
