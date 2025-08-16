/*CMD
  command: /gtct
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Get Contact 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var pre = Bot.getProperty("Number_Verify")
if (pre == "✅"){
Bot.runCommand("/getphone")}
else {
/*var key = Bot.getProperty("Chan")
var id = user.telegramid
Api.getChatMember({
  chat_id: key,
  user_id: id,
  on_result: "/isjoined"
})}*/
   Bot.runCommand("M")}
