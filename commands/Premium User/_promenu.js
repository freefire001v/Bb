/*CMD
  command: /promenu
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Premium User
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if(request.data){
var message_id = request.message.message_id
var chat_id = request.message.chat.id

Api.deleteMessage({
chat_id :  chat_id,
message_id : message_id
})
var userStat = User.getProperty("userStatus")

if (!userStat | (userStat == "left")) {
//your code if user is not member of your channel or if user left.
//Bot.RunCommand("/start"); //recommended 
 return
} else if (
  (userStat == "member") |
  (userStat == "administrator") |
  (userStat == "creator")
) {
}

//your code if user is member of your channel
//Bot.sendMessage("You are member of the channel")

}
