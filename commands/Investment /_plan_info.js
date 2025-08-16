/*CMD
  command: /plan_info
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Investment 
  answer: 
  keyboard: 
  aliases: 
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
        { text: "📑 Hourly Plans", callback_data: "/hour_plan" },
        { text: "📑 Daily  Plans", callback_data: "/daily_plan" }
      ],
      [
        { text: "📑 Weekely Plans", callback_data: "/week_plan" },
        { text: "📑 Monthly Plans", callback_data: "/month_plan" }
      ],
      [{ text: "↩️ Back", callback_data: "/ing23" }]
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

