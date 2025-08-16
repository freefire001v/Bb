/*CMD
  command: /set_offer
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
  text: "<b>🎁 How Much × You Want Set Offer.</>",
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/private_panel" }]]
  }
})
Bot.runCommand("/set_offer_2") 
