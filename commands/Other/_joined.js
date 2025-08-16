/*CMD
  command: /joined
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Other

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: check
  group: 
CMD*/

if(request.data){
var message_id = request.message.message_id
var chat_id = request.message.chat.id
Api.deleteMessage({
chat_id:chat_id,
message_id : message_id
})
}
let id = user.telegramid
var key = Bot.getProperty("Chan");
Api.getChatMember({ 
    chat_id : request.message.chat.id,
    user_id : user.telegramid,
  on_result: "/isjoined"
})
