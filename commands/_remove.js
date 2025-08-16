/*CMD
  command: /remove
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (params == user.telegramid) {
  var message_id = request.message.message_id
  var chat_id = request.message.chat.id

  Api.deleteMessage({
    chat_id: chat_id,
    message_id: message_id
  })
} else {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text:
      "🛠 Sorry, only the original author and administrators of this chat are allowed to remove messages!",
    show_alert: true
  })
}

