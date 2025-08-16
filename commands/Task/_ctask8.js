/*CMD
  command: /ctask8
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Task
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (message.includes("@")) {
  Bot.sendMessage("❌* Enter Username Without @*")
Bot.runCommand("/ctask8")
  return
}
User.setProperty("promo_link", message)
  Bot.runCommand("/ctask9")
