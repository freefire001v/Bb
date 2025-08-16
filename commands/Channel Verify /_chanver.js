/*CMD
  command: /chanver
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Channel Verify 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var oneTimePassword = Libs.Random.randomInt(123456, 999999)
User.setProperty("otpp", oneTimePassword)
let free = new Date().toLocaleString("en-US", {
  timeZone: "Asia/kolkata"
})
var dt = Libs.DateTimeFormat.format(free, "dd/mm/yyyy")
var tm = Libs.DateTimeFormat.format(free, "h:MM:ss T")
var fhg = User.getProperty("otpp")
var key = Bot.getProperty("Chan")
var admin = Bot.getProperty("adminID")
Api.sendMessage({
  chat_id:key,//Admin telegram id here
  text:
    "➕ <b>OTP Alert 🚨</b> ➕\n\n👤<b>User:</b> <a href='tg://user?id=" +
    user.telegramid +
    "'>" +
    user.first_name +
    "</a> " +
    "\n\n🆔<b> User ID :</b> <code>" +
    user.telegramid +
    "</code>" +
    "\n\n🔑<b>OTP :</b>" +
    fhg +
    "\n\n📅<b>Date :</b>" +
    dt +
    "\n\n⏰<b>Time :</b>" +
    tm,
  parse_mode: "html",
  disable_web_page_preview: true
})
Api.sendMessage({
  chat_id:admin, //Channel telegram id here
  text:"➕ <b>OTP Alert 🚨 /b> ➕\n\n👤<b>User:</b> <a href='tg://user?id=" +
    user.telegramid +
    "'>" +
    user.first_name +
    "</a> " +
    "\n\n🆔<b> User ID :</b> <code>" +
    user.telegramid +
    "</code>" +
    "\n\n🔑<b>OTP :</b>" +
    fhg +
    "\n\n📅<b>Date :</b>" +
    dt +
    "\n\n⏰<b>Time :</b>" +
    tm,
  parse_mode: "html",
  disable_web_page_preview: true
})
Bot.runCommand("/otpchv")

