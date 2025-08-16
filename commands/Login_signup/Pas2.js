/*CMD
  command: Pas2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Login/signup
  answer: ❗ Enter Password To Login Again
  keyboard: 
  aliases: 
  group: 
CMD*/

var id = User.getProperty("password1p")
if (message == id){
Bot.runCommand("/script")
}else{
Bot.sendMessage("*🚫 Wrong Password Try To Send Correct Password *");
Bot.runCommand("log2")
}
