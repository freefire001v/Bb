/*CMD
  command: log2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Login/signup
  answer: 🚨 Resend Your 10 Digit UserID To Login
  keyboard: 
  aliases: 
  group: 
CMD*/

var id = User.getProperty("password1c")
if (message == id){
Bot.runCommand("pas")
}else{
Bot.sendMessage("*🚫 Wrong Username Or No Account Exist With That Username*");
Bot.runCommand("log2")
}
