const express = require("express");
const cors = require("cors");
const contactsRouter = require("./app/routes/contact.route"); // Thêm dòng này

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Welcome to contact book application." });
});

app.use("/api/contacts", contactsRouter); // Thêm dòng này 

module.exports = app;