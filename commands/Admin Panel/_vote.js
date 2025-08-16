/*CMD
  command: /vote
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin Panel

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
var vote = Libs.ResourcesLib.anotherChatRes("Vote", rr)
var mm = request.message.message_id
var al = User.getProperty("Vote" + rr)
var us = Bot.getProperty("ban_ho" + rr)
if (vote.value() == 25) {
  Bot.setProperty("Ban" + us, false)
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "😎 User Has Been Unbanned.",
    show_alert: true
  })
} else {
  if (!al || al == false) {
    vote.add(+1)
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "+1",
      show_alert: false
    })
    Bot.editInlineKeyboard(
      [
        [
          {
            title: "🗳️ Complete Vote (" + vote.value() + "/25)",
            command: "/vote " + rr
          }
        ]
      ],
      mm
    )
    User.setProperty("Vote" + rr, true)
  } else {
    vote.add(-1)
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "-1",
      show_alert: false
    })
    Bot.editInlineKeyboard(
      [
        [
          {
            title: "🗳️ Complete Vote (" + vote.value() + "/25)",
            command: "/vote " + rr
          }
        ]
      ],
      mm
    )
    User.setProperty("Vote" + rr, false)
  }
}

