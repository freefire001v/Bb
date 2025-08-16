/*CMD
  command: /redeem_3
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var receive = params.split("=")
var clus = receive[1]
var ti = Bot.getProperty("Code=" + clus)
var mm = User.getProperty("sw")
if (!ti) {
  Api.editMessageText({
    message_id: mm,
    text: " <b>❗ Invalid code</>",
    parse_mode: "html",
    disable_web_page_preview: true
  })
  return
} else if (ti == "null") {
  Api.editMessageText({
    message_id: mm,
    text: "<b>⚠️ The code is already Redeemed</>",
    parse_mode: "html",
    disable_web_page_preview: true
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
    clus +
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
Api.editMessageText({
  message_id: User.getProperty("sw"),
  text:
    "<b>🎊Congratulations, Code successfully Redeemed. \n\n❤️‍🔥 " +
    ti +
    " " +
    cur +
    " Added to your Balance.</>",
  parse_mode: "html",
  disable_web_page_preview: true
})
Bot.setProperty("Code=" + clus, "null")
return

