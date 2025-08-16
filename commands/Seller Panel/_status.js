/*CMD
  command: /status
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Seller Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var yy = params.split("#-#-#")
var nam = yy[0]
var bac = yy[1]
var id = nam
var ff = Bot.getProperty("Uploaded" + nam)
var size = ff.file_size
var ext = ff.file_ext
var name = ff.file_name
var prc = ff.file_prc
var fix = ff.file_fixed
var des = ff.file_des
var photo = ff.file_photo
var cat = ff.file_cat
var ddd = (prc / fix) * 100
var dd = 100 - ddd
var cur = Bot.getProperty("cur")
var st = Bot.getProperty("Status" + id)
if (st == "On") {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❕ Script" + name + " has been now Disabled for Sell ",
    show_alert: true
  })
  var st = Bot.setProperty("Status" + id, "Off")
} else {
  var st = Bot.setProperty("Status" + id, "On")
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❕ Script " + name + " has been now Enabled for Sell ",
    show_alert: true
  })
}
var stt = Bot.getProperty("Status" + id)
if (stt == "On") {
  var stt = "✅"
} else {
  var stt = "❌"
}
if (prc == 0 || prc < 0.001) {
  var cst = "<b>Free</>"
} else {
  if (fix == prc || fix < prc) {
    var cst = "<i> " + prc + "</> <b>" + cur + "</>"
  } else {
    var cst =
      "<s>" +
      fix +
      "</> <i>" +
      prc +
      "</> <b>" +
      cur +
      "\n➡️ [ " +
      dd.toFixed(1) +
      "% Off On This Script ]</>"
  }
}
var tt = `<b>📚 Script Name:</> <i>${name}</>

<b>🎐 Script Size:</> ${size} <b>KB</>

🪭<b> File Extension:</> ${ext}

💵<b> Price:</> ${cst} 

📜<b> Script Info:</> <i>${des}</>`

var button = [
  [
    { text: "✒️ Edit Name", callback_data: "/name " + id },
    { text: "✍ Edit Description", callback_data: "/des " + id }
  ],
  [
    { text: "🖊 Edit Photo", callback_data: "/photo " + id },
    {
      text: "✡ Status ->>" + stt,
      callback_data: "/status " + id + "#-#-#" + bac
    }
  ],
  [{ text: "🗑 Delete Script", callback_data: "/delete " + id + "#-#-#" + bac }],
  [
    {
      text: "✅ Buy Now",
      callback_data: "/bot-buy2004 " + id + "-" + user.telegramid
    }
  ]
]
Api.editMessageCaption({
  message_id: request.message.message_id,
  caption: tt,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: button }
})

