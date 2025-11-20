const express = require("express");
const router = express.Router();
const { User } = require("../models/user");
const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

const secretKey = "EduMaster2024"; // Clé secrète pour le JWT


// Route d'inscription
router.post("/register", async (req, res) => {
    try {


        console.log("eeee")
      const { firstName, lastName, email, password } = req.body;
  
      // Vérifier si l'utilisateur existe déjà
      let user = await User.findOne({ email });
      if (user) return res.status(400).send("Email already exists");

      console.log("EEEEEE")
  
      // Hacher le mot de passe
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      // Créer un nouvel utilisateur
      user = new User({
        firstName,
        lastName,
        email,
        password: hashedPassword,
      });
  
      // Sauvegarder l'utilisateur
      await user.save();
      console.log("asba")

      res.status(201).send(user);
    } catch (error) {
      res.status(500).send("Internal Server Error");
    }
  });

  // Route de connexion
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Vérifier si l'utilisateur existe
    const user = await User.findOne({ email });
    if (!user) return res.status(400).send("Invalid email or password");

    // Vérifier le mot de passe
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).send("Invalid email or password");

    // Générer un token JWT
    const token = jwt.sign(
      { _id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email },
      secretKey,
      { expiresIn: "2h" }
    );

    res.status(200).send({ message: "Login successful", token });
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
});




module.exports = router;
