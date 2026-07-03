const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require("cors");
const sendEmail = require("./sendEmail");
const {
  buildYouthBoardApplicationHtml,
  buildYouthBoardApplicationText,
} = require("./youthBoardApplicationTemplate");

require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post("/mailer/sendemail", async (req, res) => {
  console.log("Request received");

  const messageData = {
    ...req.body,
  };

  // Format the message
  let formattedMessage = "";
  for (const [key, value] of Object.entries(messageData)) {
    const formattedKey = key
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
    formattedMessage += `${formattedKey}: ${value}\n`;
  }
  console.log(formattedMessage);
try {
    await sendEmail({
      email: "volunteer@turnbacktheblock.com",
      subject: `${messageData['form-name']}`,
      message:formattedMessage
    });
    console.log(user)

    res.status(200).json({ success: true, msg: "Email sent" });
  } catch (error) {
    console.log("entered")
}
//  res.status(200)
});

app.post("/mailer/youth-board-application", async (req, res) => {
  console.log("Youth board application request received");

  const data = { ...req.body };
  const applicantName = [data["first-name"], data["last-name"]]
    .filter(Boolean)
    .join(" ");

  try {
    await sendEmail({
      email: process.env.EMAIL_TO || "ashley@turnbacktheblock.com",
      subject: `New Youth Leadership Board Application${
        applicantName ? ` - ${applicantName}` : ""
      }`,
      message: buildYouthBoardApplicationText(data),
      html: buildYouthBoardApplicationHtml(data),
    });

    res.status(200).json({ success: true, msg: "Email sent" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, msg: "Failed to send email" });
  }
});





const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
