/*CMD
  command: 📁 Mod Apps
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Login/signup
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var mud = Bot.getProperty("Logsin")
if (mud == "✅") {
  Bot.runCommand("/logsin")
} else {
  Bot.runCommand("/script")
}

