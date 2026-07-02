const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require("cors");
const sendEmail = require("./sendEmail");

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





const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
