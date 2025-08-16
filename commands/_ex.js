/*CMD
  command: /ex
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

var ex = Libs.ResourcesLib.anotherChatRes("EX", "global")
var uu = User.getProperty("Exalways")
if (uu == true) {
  ex.add(-1)
  if (!request.message) {
} else {
  Bot.editInlineKeyboard(
    [[{ title: "❤️‍🔥 Best Bot (" + ex.value() + ")", command: "/ex" }]],
    request.message.message_id
  )
}
  User.setProperty("Exalways", false, "bolean")
  Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "-1",
  show_alert: false
})
  return
}
ex.add(1)
if (!request.message) {
} else {
  Bot.editInlineKeyboard(
    [[{ title: "❤️‍🔥 Best Bot (" + ex.value() + ")", command: "/ex" }]],
    request.message.message_id
  )
}
User.setProperty("Exalways", true, "bolean")
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "+1",
  show_alert: false
})

