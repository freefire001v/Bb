/*CMD
  command: /removet1
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Channel link
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var removeid = User.getProperty("removet5")
var hello =-100201410539
/*Bot.kickChatMember({
  chat_id:-1002014105397,
  user_id: removeid
})*/

Api.Kickchatmember({
    chat_id:hello,
    user_id:removeid,
    // callback command to execute after kicking the member
    on_result: "/removet2"
});
