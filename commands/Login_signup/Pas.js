/*CMD
  command: Pas
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Login/signup
  answer: Enter Password To Login
  keyboard: 
  aliases: 
  group: 
CMD*/

var id = User.getProperty("password1p")
if (message == id){
Bot.runCommand("/script")
}else{
Bot.sendMessage("*🚫 Wrong Password Try to send Correct Password *");
Bot.runCommand("Pas2")
}



