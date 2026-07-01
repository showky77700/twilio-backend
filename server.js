const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();

// Twilio يرسل البيانات بصيغة x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }));

app.post("/sms", (req, res) => {
    const from = req.body.From;
    const to = req.body.To;
    const body = req.body.Body;

    console.log("من:", from);
    console.log("إلى:", to);
    console.log("الرسالة:", body);

    // حفظ الرسائل في ملف
    fs.appendFileSync(
        "messages.txt",
        `من: ${from}\nإلى: ${to}\nالرسالة: ${body}\n-----------------\n`
    );

    // Twilio يحتاج رد XML فارغ
    res.set("Content-Type", "text/xml");
    res.send("<Response></Response>");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});