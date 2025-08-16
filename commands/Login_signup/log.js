/*CMD
  command: log
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Login/signup
  answer: Send Your 10 Digit UserID To Login
  keyboard: 
  aliases: 
  group: 
CMD*/

var id = User.getProperty("password1c")
if (message == id){
Bot.runCommand("Pas")
}else{
Bot.sendMessage("*🚫 Wrong Username Or No Account Exist With That Username*");
Bot.runCommand("log2")
}



