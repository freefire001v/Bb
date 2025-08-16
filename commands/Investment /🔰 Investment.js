/*CMD
  command: 🔰 Investment
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Investment 
  answer: 
  keyboard: 
  aliases: /ing23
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
    k = [
      [
        {
          text: "T&C",
          callback_data: "/t&c"
        }
      ],
      [
        { text: "📑 Plans", callback_data: "/plan_info " },
        { text: "🌐 Investment", callback_data: "/get_pro" }
      ],
      [{ text: "↩️ Back", callback_data: "M" }]
    ]
  var inkey = k
  if (request.message_id) {
    Api.sendPhoto({
      photo: "https://t.me/ddddddd7890/74",
      caption: tto,
      parse_mode: "html",
      disable_web_page_preview: true,
      reply_markup: { inline_keyboard: inkey }
    })
    return
  }

  Api.editMessageMedia({
    message_id: request.message.message_id,
    media: {
      type: "photo",
      media: "https://t.me/ddddddd7890/74",
      caption: tto,
      parse_mode: "html"
    },
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: inkey }
  })
} else {
  Bot.sendMessage("*🚯 Investment Has Been Currently Disabled..*")
}

