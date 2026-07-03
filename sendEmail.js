const nodemailer = require("nodemailer");


const sendEmail = async options => {
  const transport = nodemailer.createTransport({
    host: process.env.HOST || "mail.smtp2go.com",
    port: 2525,
    auth: {
      user:  "turn-back-the-block",
      pass:   "Om8eeFtBRlnxG3Sq"
    },
  });
console.log(process.env.HOST)
console.log(process.env.USER)  
  const message = {
    from: 'tbtb@xpoforms.com',
    to: options.email,
    subject: options.subject,
    text: options.message,
    ...(options.html ? { html: options.html } : {}),
  };
  try {
console.log("Entered")
    const info = await transport.sendMail(message);
    console.log(info)
  
  } catch (error) {
console.log(error)    
  }
  };
module.exports = sendEmail;
