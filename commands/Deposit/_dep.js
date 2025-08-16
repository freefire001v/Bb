/*CMD
  command: /dep
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var dp = Bot.getProperty("dpnotify") 
if (dp == "✅") {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "🛠 Currently Deposit Is Off",
    show_alert: true
  })
  return
}
User.setProperty("deposit_cur", params)
var mm = User.getProperty("dep")
Api.editMessageCaption({
  message_id: mm,
  caption: "*How Much You Want Deposit " + params + "*",
  parse_mode: "markdown",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/deposit" }]]
  }
})
Bot.runCommand("/dep_2") 
