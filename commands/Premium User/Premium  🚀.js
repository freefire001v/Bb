/*CMD
  command: Premium  🚀
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Premium User

  <<ANSWER

  ANSWER
  keyboard: 
  aliases: /premium
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var gop = Bot.getProperty("premium")
if (gop == "✅") {
  var tto = "<b> Welcome To 👑 Premium & 💫 Pro Pannel </>",
    k = [
      [
        {
          text: "🔑 Login",
          callback_data: "/premium_login"
        }
      ],
      [
        { text: "👑 Get Premium", callback_data: "/get_premium " },
        { text: "💫 Get Pro", callback_data: "/get_pro" }
      ],
      [{ text: "↩️ Back", callback_data: "M" }]
    ]
  var inkey = k
  if (request.message_id) {
    Api.sendPhoto({
      photo: "https://t.me/ddddddd7890/73",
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
      media: "https://t.me/ddddddd7890/73",
      caption: tto,
      parse_mode: "html"
    },
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: inkey }
  })
} else {
  Bot.sendMessage("*🚯 Premium Panel Has Been Currently Disabled..*")
}

