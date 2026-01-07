import express from "express";
import User from "../models/User.js";
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
const jwtSecret = "MynameisEndtoEndYouTubeChannel$#"
const router = express.Router();

// ======= SIGNUP =======
router.post("/createuser", [
  body('email', "Email is not valid").isEmail(),
  body('password', "Password must be at least 5 characters").isLength({ min: 5 })
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ error: errors.array() });
  
  const salt = await bcrypt.genSalt(10);
  let secPassword = await bcrypt.hash(req.body.password,salt)

  try {
    const name = req.body.name.trim();
    const location = req.body.location.trim();
    const email = req.body.email.trim().toLowerCase();
    const password = secPassword;

    await User.create({ name, location, email, password });
    res.json({ success: true });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

// ======= LOGIN =======
router.post("/loginuser", [
  body('email', "Email is not valid").isEmail(),
  body('password', "Password must be at least 5 characters").isLength({ min: 5 })
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ error: errors.array() });

  try {
    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password.trim();

    const userdata = await User.findOne({ email });
    if (!userdata) return res.status(400).json({ error: "Try login with correct credentials" });

    const pwdCompare = await bcrypt.compare(req.body.password,userdata.password)
    if (!pwdCompare) {
      return res.status(400).json({ error: "Try login with correct credentials" });
    }
    const data = {
      user:{
        id:userdata.id
      }
    }
    const authToken = jwt.sign(data,jwtSecret)

    return res.json({ success: true,authToken:authToken });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

export default router;
