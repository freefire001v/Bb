/*CMD
  command: checkgh
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Force Join
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var user = options.result.status
if ((user == "member") | (user == "administrator") | (user == "creator")) {
  //Bot.runCommand("/verify")
  Bot.runCommand("M")
}

if (user == "left") {
  Bot.sendMessage("*⚠️ You Must Join Our All Channels*")
}
