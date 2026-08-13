const express = require("express");
const cors = require("cors");

const sequelize = require("./config/database");

const User = require("./models/userModel");

const userRoutes = require("./routes/userRoute");

require("dotenv").config();

const app = express();


// Middle
app.use(cors());
app.use(express.json());


// Serve frontend
app.use(express.static("public"));


// Routes
app.use("/api", userRoutes);


const PORT = process.env.PORT || 5000;


async function startServer() {

    try {

        await sequelize.authenticate();

        console.log("Database connected successfully!");

        await sequelize.sync();

        console.log("User table created successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on PORT:${PORT}`);
        });

    } catch (error) {

        console.log("Database connection error:", error);

    }
}


startServer();