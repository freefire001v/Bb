/*CMD
  command: 👤 Account Information
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Details

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 🆔 account info, 👤 account, /account, 🗃 account
  group: 
CMD*/

var profile = User.getProperty("profile")
if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}

var level = Libs.ResourcesLib.anotherUserRes("level", user.telegramid)
var cur = Bot.getProperty("cur")
var wallet = User.getProperty("wallet")
var balance = Libs.ResourcesLib.userRes("balance")
var userwith = Libs.ResourcesLib.userRes("userwith")
var phpsbuy = Libs.ResourcesLib.userRes("phpsbuy")
let sc = Libs.Random.randomInt(10, 90)
let reflist = Libs.ReferralLib.getRefCount()
var withamount = User.getProperty("withamount")
let tgid = user.telegramid
let button = [
  [
    { text: "🪧 Ping", callback_data: "/ping" },
    { text: "❤ Rate Us", callback_data: "/rateus" }
  ],
  [
    { text: "🐌 Transfer Balance", callback_data: "/t_o_bal" },
    { text: "🚀 Change UPI", callback_data: "/wallet" }
  ]
]
var tt = `<b>👤 Name :</> <code>${user.first_name}</>

<b>🆔 User ID :</> <code>${chat.chatid}</>

<b>💵 Balance :</> <code>${balance.value()}</> <b>${cur}</>

<b>❄️ UPI ID :</> <code>${wallet}</>

<b>🤑 Last Withdraw :</> <code>${withamount}</><b>${cur}</>

<b>💰 Total Withdraw :</> <code>${userwith.value()}</><b>${cur}</>`

if (!profile) {
  var ph = "https://t.me/ddddddd7890/63"
} else {
  var ph = profile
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

