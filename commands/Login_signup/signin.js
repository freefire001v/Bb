/*CMD
  command: signin
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Login/signup
  answer: Enter 10 Digit Number To Create USER ID 
  keyboard: 
  aliases: 
  group: 
CMD*/

var useralready = User.getProperty("UserStatus1c")
if (useralready == "yes") {
  Bot.sendMessage("You Already Registered!")
  return
}
function isNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n)
}
if (!isNumeric(message)) {
  Bot.sendMessage("Numeric Values Only")
  return
}
if (message.length == 10) {
  User.setProperty("password1c", message, "string")
  Bot.sendMessage("*🎁Registration Successfully Completed*")
  Bot.sendMessage("*Your Userid :* `" + message + "`", { on_result: "/signinpass" })
  User.setProperty("UserStatus1c", "yes")
  return
}
Bot.sendMessage("*UserID Should Be 10 Characters Long*")
Bot.runCommand("signin")
