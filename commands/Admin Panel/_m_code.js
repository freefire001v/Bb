/*CMD
  command: /m_code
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

Api.editMessageText({
  message_id: User.getProperty("private"),
  text: "<b>📥 SEND THE AMOUNT.</>",
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: "⬅️ Back", callback_data: "/user_setting" }]]
  }
})
Bot.runCommand("/m_card_2") 
