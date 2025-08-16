/*CMD
  command: /ban_user_2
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
var adm = Bot.getProperty("adminID")
if (adm == user.telegramid) {
  var id = Bot.getProperty("Chat" + message)

  if (!id) {
    var tt = "❌ <b>User Not Found In Database.</>"
  } else {
    var inff = "<a href='tg://user?id=" + message + "'>User</>"
    Bot.setProperty("Ban" + message, true)
    var tt = "✅ " + inff + " <b>Has Been Banned.</>"
  }
  Api.editMessageText({
    message_id: User.getProperty("private"),
    text: tt,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/user_setting" }]]
    }
  })
  return
}

