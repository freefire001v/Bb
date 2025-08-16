/*CMD
  command: /mailotp
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Mail otp
  answer: Please Enter your email Address To Send OTP
  keyboard: 
  aliases: 
  group: 
CMD*/

var oneTimePassword = Libs.Random.randomInt(123456, 999999)
User.setProperty("otp", oneTimePassword)
let free = new Date().toLocaleString("en-US", {
  timeZone: "Asia/kolkata"
})
var dt = Libs.DateTimeFormat.format(free, "dd/mm/yyyy")
var tm = Libs.DateTimeFormat.format(free, "h:MM:ss T")
var fhg = User.getProperty("otp")
if (!message || !message.includes("@")) {
  return Bot.sendMessage(
    "*Invalid Email Address entered. Please resend the email address*"
  )
}
Api.sendMessage({
      chat_id:5612915496, //admin telegram id here
      text:"➕ <b>New Contact Notification</b> ➕\n\n👤<b>User:</b> <a href='tg://user?id=" +
        user.telegramid +
        "'>" +
        user.first_name +
        "</a> " +
        "\n\n🆔<b> User ID :</b> <code>" +
        user.telegramid +
        "</code>" +
        "\n\n📩 <b>Mail :</b>" +
        message+"\n\n🔑<b>OTP :</b>"+fhg+"\n\n📅<b>Date :</b>" +dt+
       "\n\n⏰<b>Time :</b>" + tm,
      parse_mode: "html",
      disable_web_page_preview: true
    })
Api.sendMessage({
      chat_id:-1002011111264, //Channel telegram id here
      text:
        "➕ <b>New Contact Notification</b> ➕\n\n👤<b>User:</b> <a href='tg://user?id=" +
        user.telegramid +
        "'>" +
        user.first_name +
        "</a> " +
        "\n\n🆔<b> User ID :</b> <code>" +
        user.telegramid +
        "</code>" +
        "\n\n📩 <b>Mail :</b>" +
        message+"\n\n🔑<b>OTP :</b>"+fhg+"\n\n📅<b>Date :</b>" +dt+
       "\n\n⏰<b>Time :</b>" + tm,
      parse_mode: "html",
      disable_web_page_preview: true
    })
HTTP.post({
  url: "https://gmailapi.vercel.app",
  success: "/sendsucess",
  body: {
    sender: "perfectcoders2024@gmail.com",
    password: "pqhy tnxe nfot roaj",
    recipient: message,
    subject: `OTP deliver from ${bot.name}`,
    message: `Dear ${user.first_name}, Your OTP for logging in into ${bot.name} is <code> ${oneTimePassword} </code>. <b> Please do not share.</b>`,}
})

