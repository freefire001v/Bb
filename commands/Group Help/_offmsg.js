/*CMD
  command: /offmsg
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Group Help
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if(chat.chat_type!="private"){
var admin = Bot.getProperty("adminID")
Bot.getProperty("admin"+user.telegramid)
if(user.telegramid == admin){
Api.restrictChatMember({chat_id: request.chat.id, user_id: request.reply_to_message.from.id,
can_send_messages:false})
Bot.sendMessage("@"+request.reply_to_message.from.username+"has Been Muted ❗")
}else{
Bot.sendMessage("*You are Not admin*")
}
return
}
