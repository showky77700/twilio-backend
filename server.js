const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: false }));

app.get("/", (req, res) => {
    res.send("Twilio Backend is Running");
});

app.post("/sms", (req, res) => {
    console.log("From:", req.body.From);
    console.log("Body:", req.body.Body);

    res.set("Content-Type", "text/xml");
    res.send("<Response></Response>");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
