const express = require("express");

const {
    createUser,
    getUsers,
    deleteUser
} = require("../contrallers/userContraller");

const router = express.Router();

//post user
router.post("/users", createUser);

//get user
router.get("/users", getUsers);

//delete user
router.delete("/users/:id", deleteUser);


module.exports = router;