/*CMD
  command: /bonready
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

var bn = Bot.getProperty("bonus_al" + user.telegramid, "🔔")
if (bn == "🔔") {
  var poll = [[{ text: "🎁 Claim Bonus", callback_data: "💝 Bonus" }]]
  Api.sendMessage({
    text: "*🎁 Your Daily Bonus Is Ready Claim Now*",
    parse_mode: "markdown",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: poll }
  })
  return
}

