/*CMD
  command: /set_currency_2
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
if (adm == chat.chatid) {
  Bot.setProperty("cur", message)
  Api.editMessageText({
    message_id: User.getProperty("private"),
    text: "<b>✅ Currency Has Been Set. </>",
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/main_setting" }]]
    }
  })
  return
}

