/*CMD
  command: 🤩 Withdraw
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Withdraw 2
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var wth = Bot.getProperty("withdraww")
if (wth =="✅"){
var profile = User.getProperty("profile")
if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}

var cur = Bot.getProperty("cur")
var wallet = User.getProperty("wallet")
var balance = Libs.ResourcesLib.userRes("balance")
let tgid = user.telegramid
let button = [
  [
    { text: "🪧 History", callback_data: "/ping" },
    { text: "💰 Withdraw", callback_data: "withdrawbbb" }
  ],
  [
    { text: "🐌 Transfer Balance", callback_data: "/t_o_bal" },
    { text: "🚀 Change UPI", callback_data: "/wallet" }
  ]
]
var tt = `<b>💵 Balance :</> <code>${balance.value()}</> <b>${cur}</>

<b>❄️ UPI ID :</> <code>${wallet}</>`

if (!profile) {
  var ph = "https://t.me/ddddddd7890/91"
} else {
  var ph = "https://t.me/ddddddd7890/91"
}
if (request.message_id) {
  Api.sendPhoto({
    photo: ph,
    caption: tt,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: button }
  })
} else {
  Api.editMessageMedia({
    message_id: request.message.message_id,
    media: {
      type: "photo",
      media: ph,
      caption: tt,
      parse_mode: "html"
    },

    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: button }
  })
}
}
else{
Bot.sendMessage("*🚯 Withdraw Has Been Currently Disabled..*")
}
