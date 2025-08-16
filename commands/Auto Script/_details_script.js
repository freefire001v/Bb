/*CMD
  command: /details_script
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Auto Script

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var id = params
var ff = Bot.getProperty("Uploaded" + id)
if (!ff) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "🧶 I Have No Found This Script Reason Script Has Been Deleted.",
    show_alert: true
  })
  return
}
var size = ff.file_size
var ext = ff.file_ext
var name = ff.file_name
var prc = ff.file_prc
var og = size / 1024
var og2 = og.toFixed(2)
var og1 = og2 / 1024
var oo = og1.toFixed(2)
var fix = ff.file_fixed
var des = ff.file_des
var photo = ff.file_photo
var cat = ff.file_cat
var ddd = (prc / fix) * 1024
var dd = 1024 - ddd
var cur = Bot.getProperty("cur")
Bot.sendMessageToChatWithId(
  "2098233472",
  "*⚡️ New Php Buyed " + user.first_name + "*"
)
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "🪰 I Have Sent Details Of This Script In Dm Check Please.",
  show_alert: true
})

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
var thxt = `<b>📚 Script Name:</> <i>${name}</>

<b>🎐 Script Size:</> ${oo} <b>MB</>

🪭<b> File Extension:</> ${ext}

💵<b> Price:</> ${cst} 

<b>🔭 Category :</> ${cat}

📜<b> Script Info:</> <i>${des}</>`

var but = [
  [
    { text: "✅ Buy Now", callback_data: "/bot-buy2004 " + id },
    { text: "🎒 Add to Bag", callback_data: "/add_bag " + id }
  ]
]

if (!photo || photo == null) {
  Api.sendMessage({
    chat_id: user.telegramid,
    text: thxt,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: but }
  })
} else {
  Api.sendPhoto({
    chat_id: user.telegramid,
    photo: photo,
    caption: thxt,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: but }
  })
}

