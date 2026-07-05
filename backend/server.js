const express = require("express")
const dotenv = require("dotenv")
require("node:dns").setServers(["8.8.8.8", "1.1.1.1"])
const cors = require("cors")
const connectDB = require("./config/db")
const authRoutes = require("./routes/authRoutes")
const authMiddleware = require("./middleware/authMiddleware")
const courseRoutes = require("./routes/courseRoutes")
const enrollmentRoutes = require("./routes/enrollmentRoutes")
const adminRoutes = require("./routes/adminRoutes")

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes)

app.get("/", (req,res) => {
    res.send("Course Management")
})

app.get("/api/profile", authMiddleware, (req,res) => {
    res.json({
        success: true,
        msg: "Protected route",
        user: req.user,
    });
});

app.use("/api/course", courseRoutes)

app.use("/api/enrollment", enrollmentRoutes)

app.use("/api/admin", adminRoutes)

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`)
})