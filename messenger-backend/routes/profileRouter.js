const { Router } = require("express");
const profileRouter = Router();
const profileController = require('../controllers/profileController')

//routes for user's to update their personal profile (bio, display pic, etc.)

module.exports = profileRouter;