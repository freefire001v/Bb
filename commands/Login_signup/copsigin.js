/*CMD
  command: copsigin
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Login/signup
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var useralready = User.getProperty("UserStatus1c")
if (useralready !="yes") {
  Bot.sendMessage("No Account Found!")
  return
} 
var tt = User.getProperty("password1c")
var pp = User.getProperty("password1p")
var log = [{ title: "♻️ Log In", command: "log" }]
var ff = "👤 Your Account Details:-\n\n🪪 UserID: "+tt+"\n\n🔑 Password: "+pp+"\n\n❌ Don't Share With Others"

Bot.sendInlineKeyboard(log,ff)

