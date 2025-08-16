/*CMD
  command: /prest
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Premium User
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if(params === ""+user.telegramid+""){
var chan = "@purchasealert";
let id = user.telegramid
Api.getChatMember({ 
chat_id : chan,
user_id : id,
on_result :"/prechek"})  
  }else{
Api.answerCallbackQuery({
  callback_query_id: request .id,
  text: "Sorry this is not for you",
  show_alert: true
})
}
