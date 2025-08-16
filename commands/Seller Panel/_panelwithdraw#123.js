/*CMD
  command: /panelwithdraw#123
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Seller Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /withdraw
  group: 
CMD*/

let balance = Libs.ResourcesLib.userRes("sc")
var cur = Bot.getProperty("cur")
if (balance.value() < 1) {
  Bot.sendMessage("You Need Minimum 1 " + cur + " to Withdraw!")
  return
}
Bot.runCommand("/panelwithdraw#124")

