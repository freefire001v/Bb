/*CMD
  command: /r_c_2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Api.deleteMessage({ message_id: request.message_id })
var ti = Bot.getProperty("Code=" + message)
var mm = User.getProperty("dep")
if (!ti) {
  Api.editMessageCaption({
    message_id: mm,
    caption: " <b>❗ Invalid code</>",
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/deposit" }]]
    }
  })
  return
} else if (ti == "null") {
  Api.editMessageCaption({
    message_id: mm,
    caption: "<b>⚠️ The code is already Redeemed</>",
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/deposit" }]]
    }
  })
  return
} else var balance = Libs.ResourcesLib.userRes("balance")
var key = Bot.getProperty("Chan")
var cur = Bot.getProperty("cur")

balance.add(ti)
Api.sendMessage({
  chat_id: key,
  text:
    "<b>❤️‍🔥 New Code Redeemed ❤️‍🔥\n━━━━━━━━━━━━━━━━━━\n👷 Name:</> " +
    user.first_name +
    "\n<b>💛 Code:</> <code>" +
    message +
    "</>\n<b>💲Amount:</> " +
    ti +
    " 💎<b>" +
    cur +
    "\n━━━━━━━━━━━━━━━━━━\n➡️ Active Here " +
    key +
    "</>",
  parse_mode: "html",
  reply_markup: {
    inline_keyboard: [
      [{ text: "📌 Join Now", url: "https://t.me/" + bot.name + "" }]
    ]
  }
})
Api.editMessageCaption({
  message_id: User.getProperty("dep"),
  caption:
    "<b>🎊Congratulations, Code successfully Redeemed. \n\n❤️‍🔥 " +
    ti +
    " " +
    cur +
    " Added to your Balance.</>",
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/deposit" }]]
  }
})
Bot.setProperty("Code=" + message, "null")
return

