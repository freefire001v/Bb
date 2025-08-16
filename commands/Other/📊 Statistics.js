/*CMD
  command: 📊 Statistics
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Other

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /stat, 💹 stats
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
if (request.data) {
  var message_id = request.message.message_id
  var chat_id = request.message.chat.id

  Api.deleteMessage({
    chat_id: chat_id,
    message_id: message_id
  })
}
let free = new Date().toLocaleString("en-US", {
  timeZone: "Asia/kolkata"
})

var dt = Libs.DateTimeFormat.format(free, "dd/mm/yyyy")
var tm = Libs.DateTimeFormat.format(free, "h:MM:ss T")
var userpayment = Libs.ResourcesLib.anotherChatRes("userpayment", "global")
var status = Libs.ResourcesLib.anotherChatRes("status", "global")
  .value()
  .toFixed(0)
//var rn = Libs.Random.randomInt(1,30)
//userPayment.add(rn)
//var run = Libs.Random.randomInt(1,30)
//status.add(run)
//userPayment.add(-1000)
var inl = [[{ text: "🔄 Refresh", callback_data: "📊 Statistics#2" }]]
var text =
  "*📊 100% Live Accurate Statistics*\n\n\n🤵 *Total Members :* " +
  status +
  "\n\n*📑 Total Script Order :* " +
  userpayment.value().toFixed(0) +
  "\n\n*🔝Data for: (Today)\n📅 DATE:*_ " +
  dt +
  "_\n*⌚️ TIME:*_ " +
  tm +
  "M_\n\n*👑 Sponsored by @P*"
var Photo =
  "https://quickchart.io/chart?bkg=white&c={type:%27bar%27,data:{labels:[''],datasets:[{label:%27Total-Users%27,data:[" +
  status +
  "]},{label:%27Total-Scripts Ordered%27,data:[" +
  userpayment.value().toFixed(0) +
  "]}]}}"

Api.sendPhoto({
  photo: Photo,
  caption: text,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: inl }
})

