
// importing express and other required modules and files
const express = require("express");
const cors = require("cors");
const healthRouter = require("./routers/healthRouter");
const userNamesRouter = require("./routers/userNamesRouter");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const blogRouter = require("./routers/blogRouter");
const passport = require("./config/passport");
const authRouter = require("./routers/authRouter");

//Creating the Express application:
const app = express();

const origins = (process.env.FRONTEND_URL || "").split(",");
app.use(cors({ origin: origins }));

//Configuring middleware: allow Express to read incoming JSON data and form submissions.

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());


//Your existing homepage:This is important because we already have a GET route for /.
app.get("/", (req, res) => {
  res.status(200).json({ message: "Portfolio API is running" });
});

//Connecting your health router:making the health router accessible through /api/health.
app.use("/api/health", healthRouter);
app.use("/api/usernames", userNamesRouter);
app.use("/api/blogs", blogRouter);
app.use("/api/auth", authRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
