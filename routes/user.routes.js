
const express = require("express");
const router = express.Router();

const { createUserController } = require("../controllers/user.controllers");
const { createUserValidationMiddleware } = require("../middlewares/user.middleware");
//------create user

router.post("/create", createUserValidationMiddleware ,createUserController);


module.exports = router;