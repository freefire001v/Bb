/*CMD
  command: invite
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Invite

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 👨‍👨‍👧‍👦 referral, /invite, /reffer
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var perref = Bot.getProperty("ref_in")
let stat = Bot.getProperty("" + user.telegramid + "?Ban")

if (stat == "ban") {
  Bot.sendMessage("*You're Banned From Using The Bot ❌*")
  return
}
let cur = Bot.getProperty("cur")
let invLink = RefLib.getRefLink("" + bot.name + "", "User")
var tto =
  "<b>🤑 Earn " +
  perref +
  " " +
  cur +
  " For New Refferal\n\n🔥 Your Total Downlines: " +
  RefLib.getRefCount() +
  "\n\n👨‍👨‍👦 Refferal Earning: " +
  RefLib.getRefCount() * perref +
  " " +
  cur +
  "\n\n✅ Ref Link to share link with your friends: " +
  invLink +
  "</>"
var inl = [
  [
    {
      text: "💐 Share On Telegram",
      url: "https://t.me/share/url?text=" + invLink
    },
    { text: "🍀 My Downline", callback_data: "/list" }
  ],
  [{ text: "🏆 Top Downliner 🏆", callback_data: "/top" }]
]
var qrChartUrl =
  "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" +
  invLink +
  "&chld=H|0"
if (request.message_id) {
  Api.sendPhoto({
    photo: qrChartUrl,
    caption: tto,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: inl }
  })
  return
}
Api.editMessageCaption({
  message_id: request.message.message_id,
  caption: tto,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: inl }
})
