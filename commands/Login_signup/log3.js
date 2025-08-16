/*CMD
  command: log3
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Login/signup
  answer: Oh Try To Send Correct Password 🔑
  keyboard: 
  aliases: 
  group: 
CMD*/

var id = User.getProperty("password1c")
if (message == id){
Bot.runCommand("iap")
}else{
var log = [{ title: "😔 Forget Password", command: "copsigin" }]
var ff = " 🌹 To Know Your Account Details Click Forget Password Below"
Bot.sendInlineKeyboard(log,ff)}

