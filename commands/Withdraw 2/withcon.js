/*CMD
  command: withcon
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Withdraw 2
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var wth = Bot.getProperty("withdraw"); // Corrected property name to string
var wth2 = Bot.getProperty("gtj"); // Corrected property name to string

if (wth == "✅" && wth2 == "✅") {
    Bot.sendMessage("Gateway issue, we will fix it as soon as possible."); // Corrected method name and message formatting
} else if (wth == "✅") {
    Bot.runCommand("/with1"); // Corrected method name
} else {
    Bot.runCommand("/hf"); // Corrected method name
}
