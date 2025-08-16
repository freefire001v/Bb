/*CMD
  command: /explore
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Ratings

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!params) {
  return
}
var rr = params
var al = User.getProperty("Gived" + rr)
var mm = request.message.message_id
var tol = Libs.ResourcesLib.anotherChatRes("status", rr)
if (!al || al == false) {
  tol.add(+1)
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "+1",
    show_alert: false
  })
  Bot.editInlineKeyboard(
    [
      [
        {
          title: "🍃 Lovely Bot (" + tol.value() + ")",
          command: "/explore " + rr
        }
      ]
    ],
    mm
  )
  User.setProperty("Gived" + rr, true)
} else {
  tol.add(-1)
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "-1",
    show_alert: false
  })
  Bot.editInlineKeyboard(
    [
      [
        {
          title: "🍃 Lovely Bot (" + tol.value() + ")",
          command: "/explore " + rr
        }
      ]
    ],
    mm
  )
  User.setProperty("Gived" + rr, false)
}

