/*CMD
  command: /redeem_code
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 💎 redeem
  group: 
CMD*/

Api.editMessageCaption({
  message_id: User.getProperty("dep"),
  caption: "<b>🧧 Please Input Redeem Code. </>",
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/deposit" }]]
  }
})
Bot.runCommand("/r_c_2")

