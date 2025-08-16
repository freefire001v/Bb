/*CMD
  command: /precheck1
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Premium User
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var user = options.result.status
if ((user == "member") | (user == "administrator") | (user == "creator")) {
  User.setProperty("userStatus", user, "string")
  Bot.runCommand("/premenu")
}

if (user == "left") {
if(request.data){
var message_id = request.message.message_id
var chat_id = request.message.chat.id

Api.deleteMessage({
chat_id :  chat_id,
message_id : message_id
})
}
  User.setProperty("userStatus", "left", "string")
Api.sendMessage({
  text:
    "<b>⛔️ Must Join to our Channel</b>\n\n➡️ @your_channel_username\n\n✅ <b>After Joining, Click on 🟢 Joined</b>",
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: "🟢 Joined", callback_data: "/procheck" }]]
  }
})
}
