/*CMD
  command: /bb_api_2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Admin Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Api.deleteMessage({ message_id: request.message_id })
var adm = Bot.getProperty("admin_chat")
if (adm == user.telegramid) {
  Bot.setProperty("token", message)
  var pi = "<b>🔑 BB Api Has Been Set.</>"
  Api.editMessageText({
    message_id: User.getProperty("private"),
    text: pi,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [{ text: "⬅️ Return", callback_data: "/main_setting" }]
      ]
    }
  })
  return
}

