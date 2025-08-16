/*CMD
  command: /signinpass
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Login/signup
  answer: Send Password To Create Account 
  keyboard: 
  aliases: 
  group: 
CMD*/

var useralready = User.getProperty("UserStatus1p")
if (useralready == "yes") {
  Bot.sendMessage("You Already Registered!")
  return
}
if (message.length <= 25) {
  User.setProperty("password1p", message, "string")
  Bot.sendMessage("*🎁Registration Successfully Completed*")
  Bot.sendMessage("*Your Userid :* `" + message + "`", { on_result: "fdtoadm" })
  User.setProperty("UserStatus1p", "yes")
  return
}
Bot.sendMessage("*Password Only 25 Characters Long*")
Bot.runCommand("/signinpass")
