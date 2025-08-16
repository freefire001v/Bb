/*CMD
  command: /my_sell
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

var cur = Bot.getProperty("cur")
var txt = ""

var xxx = parseInt(params)
var pre = xxx - 1
var nex = xxx + 1

var yyy = xxx - 1
var zzz = xxx - 2
var inv = yyy + "5"
var inVex = parseInt(inv)
var inp = "" + zzz + "9"
var inPre = parseInt(inp)
if (inPre == "09") {
  var inPre = parseInt(9)
}
var inNex = parseInt(xxx + "0")

var inlkey = [[]]
var codeIndex
inlkey[1] = []
inlkey[2] = []
inlkey[3] = []
inlkey[4] = []
//inlkey[5] = []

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
  var no = parseInt(index) + 1

  var bstatus = Bot.getProperty("Status" + id)
  codeIndex = sell[index]
  if (index > inPre && index < inNex) {
    txt +=
      "\n🌼 " +
      no +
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
    if (index < inVex) {
      var keyboardRow = 0
    } else if (index < inNex) {
      var keyboardRow = 1
    }
    inlkey[keyboardRow].push({
      text: no,
      callback_data: "/Sellscript " + id + "#-#-#" + xxx + ""
    })
  }
  if (index > inNex) {
    var lolnext = lolnext + 1
  }
}
if (lolnext != 0) {
  var keyboardRow = keyboardRow + 1

  inlkey[keyboardRow].push({
    text: "◀️Previous",
    callback_data: "/my_sell " + pre + ""
  })
  inlkey[keyboardRow].push({
    text: "Next▶️",
    callback_data: "/my_sell " + nex + ""
  })
} else {
  var keyboardRow = keyboardRow + 1

  inlkey[keyboardRow].push({
    text: "◀️Previous",
    callback_data: "/my_sell " + pre + ""
  })
}
var keyboardRow = keyboardRow + 1
inlkey[keyboardRow].push({
  text: "⬆️ Return",
  callback_data: "/cr_acc"
})
var cod = "<b>💠 Your Current Scripts In Store are</b> " + no + "\n" + txt

Api.editMessageCaption({
  message_id: request.message.message_id,
  caption: cod,
  parse_mode: "html",
  reply_markup: { inline_keyboard: inlkey }
})

