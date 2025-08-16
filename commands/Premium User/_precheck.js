/*CMD
  command: /precheck
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Premium User
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var user1 = options.result.status
if ((user1 == "member") | (user1 == "administrator") | (user1 == "creator")) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "✅ You are Now Unmuted",
    show_alert: true
  })
}
if (user1 == "left") {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "🔐 You Need to Join Channel to unmute",
    show_alert: true
  })
}

