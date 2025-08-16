/*CMD
  command: /ctask9
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Task
  answer: 😎* How Many Users Can Complete Your Task*
  keyboard: 
  aliases: 
  group: 
CMD*/

function isNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n)
}

if (!isNumeric(message)) {
  Bot.sendMessage("❌ Send a Valid Number")
  Bot.runCommand("/ctask9")
  return
}
if (message < 1) {
  Bot.sendMessage("*Enter Minimum 1 Task Claimer*")
  Bot.runCommand("/ctask9")
  return
}
User.setProperty("usertask1", message)
Bot.runCommand("/ctask1")
