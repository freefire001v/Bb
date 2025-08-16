/*CMD
  command: /mpotp
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Mail otp

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var suj = Bot.getProperty("MailVerify")
if (suj == "✅"){
Bot.runCommand("/mailotp")}
else {
/*var key = Bot.getProperty("Chan")
var id = user.telegramid
Api.getChatMember({
  chat_id: key,
  user_id: id,
  on_result: "/isjoined"
})}*/
   Bot.runCommand("/chotp")}
