/*CMD
  command: checkAnswer
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Other

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!request.message) {
  return
}
var correctAnswer = params.split(" ")[0]
var userAnswer = params.split(" ")[1]
if (userAnswer != correctAnswer) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❗Wrong Captcha. Try Again",
    show_alert: true
  })
  return
}
Api.editMessageText({
  message_id: request.message.message_id,
  text: "*✅ Verification Successful*",
  parse_mode: "Markdown"
})
Bot.runCommand("/mpotp")

