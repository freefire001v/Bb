/*CMD
  command: /ban_user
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

var tt = "🆔 <b>Send User Telegram ID. </>"

Api.editMessageText({
  message_id: User.getProperty("private"),
  text: tt,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/user_setting" }]]
  }
})
Bot.runCommand("/ban_user_2") 
