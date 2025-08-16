/*CMD
  command: 📊 Statistics#2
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
var but = [[{ text: "🔄 Refresh", callback_data: "📊 Statistics#2" }]]
var cap =
  "*📊 100% Live Accurate Statistics*\n\n\n🤵 *Total Members :* " +
  status +
  "\n\n*📑 Total Script Order :* " +
  userpayment.value().toFixed(0) +
  "\n\n*🔝Data for: (Today)\n📅 DATE:*_ " +
  dt +
  "_\n*⌚️ TIME:*_ " +
  tm +
  "M_\n\n*👑 Sponsored by @p*"
var ph =
  "https://quickchart.io/chart?bkg=white&c={type:%27bar%27,data:{labels:[''],datasets:[{label:%27Total-Users%27,data:[" +
  status +
  "]},{label:%27Total-Scripts Ordered%27,data:[" +
  userpayment.value().toFixed(0) +
  "]}]}}"
Api.editMessageMedia({
  message_id: request.message.message_id,
  media: {
    type: "photo",
    media: ph,
    caption: cap,
    parse_mode: "markdown"
  },
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: but }
})

