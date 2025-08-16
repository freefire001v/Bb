/*CMD
  command: /setting
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Setting

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var splt = params.split(" ")
var us = splt[0]
var st = splt[1]
if (st == "🔔") {
  var stt = "🔕"
} else {
  var stt = "🔔"
}
Bot.setProperty(us + "" + user.telegramid, stt)
var bn = Bot.getProperty("bonus_al" + user.telegramid, "🔔")
var rf = Bot.getProperty("reffer_al" + user.telegramid, "🔔")
var broad = Bot.getProperty("broad_al" + user.telegramid, "🔔")
var tp = Bot.getProperty("tip_al" + user.telegramid, "🔔")

var pi = `🪼 <b>You Can Manage Your Notifications From Here. </>`

var inlkey = [
  [
    {
      text: "🎁 Bonus ->>" + bn,
      callback_data: "/setting bonus_al " + bn
    }
  ],
  [
    {
      text: "👬 Reffer Bonus ->>" + rf,
      callback_data: "/setting reffer_al " + rf
    }
  ],
  [
    {
      text: "🔉 Broadcast ->>" + broad,
      callback_data: "/setting broad_al " + broad
    }
  ],
  [{ text: "💰 Group Tip ->>" + tp, callback_data: "/setting tip_al " + tp }]
]

Api.editMessageText({
  message_id: request.message.message_id,
  text: pi,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: inlkey }
})

