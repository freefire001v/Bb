/*CMD
  command: /chotp
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Channel Verify 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var ker = Bot.getProperty("Channel_Verify")
if (ker == "✅"){
Bot.runCommand("/chanver")}
else {
/*var key = Bot.getProperty("Chan")
var id = user.telegramid
Api.getChatMember({
  chat_id: key,
  user_id: id,
  on_result: "/isjoined"
})}*/
   Bot.runCommand("/gtct")}
