/*CMD
  command: 📑 Hourly Plans
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Investment 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /hour_plan
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var mah = Bot.getProperty("Investment")
if (mah == "✅") {
  var tto = "<b> Welcome To Investment Pannel </>",
    k = [[{ text: "↩️ Back", callback_data: "/plan_info" }]]
  var inkey = k
  if (request.message_id) {
    Api.sendPhoto({
      photo: "https://t.me/ddddddd7890/75",
      caption: tto,
      parse_mode: "html",
      disable_web_page_preview: true,
      reply_markup: { inline_keyboard: inkey }
})
    Bot.sendKeyboard(
      "1 Hour⌛ , 2 Hours⌛ , 5 Hours⌛ , \n 8 Hours ⏳, 10 hours ⏳ , 12 Hours⏳"
    )
    return
  }

  Api.editMessageMedia({
    message_id: request.message.message_id,
    media: {
      type: "photo",
      media: "https://t.me/ddddddd7890/75",
      caption: tto,
      parse_mode: "html"
    },
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: inkey }
  })
  Bot.sendKeyboard(
    "1 Hour⌛ , 2 Hours⌛ , 5 Hours⌛ , \n 8 Hours ⏳, 10 hours ⏳ , 12 Hours⏳"
  )
} else {
  Bot.sendMessage("*🚯 Investment Has Been Currently Disabled..*")
}

