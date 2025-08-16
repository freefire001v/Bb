/*CMD
  command: /unban_2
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
var us = Bot.getProperty("Chat" + message)
var adm = Bot.getProperty("adminID")
if (adm == user.telegramid) {
  if (!us) {
    var tt = "❌ <b>Invalid Unique ID.</>"
  } else {
    var inff = "<a href='tg://user?id=" + message + "'>User</>"
    Bot.setProperty("Ban" + message, false)
    var tt = "✅ " + inff + " <b>Has Been UnBanned.</>"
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

