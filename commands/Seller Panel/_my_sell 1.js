/*CMD
  command: /my_sell 1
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

var sell = Bot.getProperty("File" + user.telegramid)

if (!sell) {
  var cod = "💠 <b>Your Current Scripts in Store are</> 0"
  var inlkey = [[{ text: "⬆️ Return", callback_data: "/cr_acc" }]]
  Api.editMessageCaption({
    message_id: request.message.message_id,
    caption: cod,
    parse_mode: "html",
    reply_markup: { inline_keyboard: inlkey }
  })
  return
}

var cur = Bot.getProperty("cur")
var txt = ""

var inlkey = [[]]
var codeIndex
inlkey[1] = []
inlkey[2] = []
inlkey[3] = []
inlkey[4] = []
inlkey[5] = []

var loooo = "0"
var lolnext = parseInt(loooo)

var cod = ""
for (var index in sell) {
  var id = sell[index].added
  var ff = Bot.getProperty("Uploaded" + id)
  var size = ff.file_size
  var ext = ff.file_ext
  var name = ff.file_name
  var prc = ff.file_prc
  var fix = ff.file_fixed
  var des = ff.file_des
  var photo = ff.file_photo
  var cat = ff.file_cat
  var inlnum = parseInt(index) + 1
  var no = inlnum

  var bstatus = Bot.getProperty("Status" + id)

  if (index < 10) {
    txt +=
      "\n🌼 " +
      inlnum +
      ". <b>" +
      name +
      "</b> ➡️ " +
      prc +
      " <b>" +
      cur +
      "</b>\n➡️ <b>" +
      bstatus +
      "</b> For Sell\n"

    codeIndex = sell[index]
    if (index < 5) {
      var keyboardRow = 0
    } else if (index < 10) {
      var keyboardRow = 1
    }
    inlkey[keyboardRow].push({
      text: no,
      callback_data: "/Sellscript " + id + "#-#-#1"
    })
  } else if (index > 9) {
    var lolnext = lolnext + 1
  }
}
if (lolnext != 0) {
  var keyboardRow = keyboardRow + 1
  inlkey[keyboardRow].push({
    text: "Next▶️",
    callback_data: "/my_sell 2"
  })
  inlkey[keyboardRow].push({
    text: "⬆️ Return",
    callback_data: "/cr_acc"
  })
} else {
  var keyboardRow = keyboardRow + 1

  inlkey[keyboardRow].push({
    text: "⬆️ Return",
    callback_data: "/cr_acc"
  })
}
var cod = "<b>💠 Your Current Scripts In Store are</b> " + no + "\n" + txt

Api.editMessageCaption({
  message_id: request.message.message_id,
  caption: cod,
  parse_mode: "html",
  reply_markup: { inline_keyboard: inlkey }
})
//Bot.sendMessage(no)

