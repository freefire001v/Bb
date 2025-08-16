/*CMD
  command: /swastik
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

var xxx = parseInt(params)
var pre = xxx - 1
var nex = xxx + 1

var revie = Bot.getProperty("ReviewsJsonList")
if (!revie) {
  var xap = "*😔 No Review Added At This Bot*"
  var btn = [[{ text: "◀️Previous", callback_data: "/swastik " + pre }]]

  Api.editMessageText({
    message_id: request.message.message_id,
    text: xap,
    parse_mode: "markdown",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: btn }
  })
  return
}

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
var revieIndex
inlkey[1] = []
inlkey[2] = []
inlkey[3] = []

var lolnext = parseInt(0)

var rew = ""
for (var index in revie) {
  var no = parseInt(index) + 1
  var ne = revie[index].name
  var bb = Bot.getProperty("reviews" + ne)
  var name = bb.name
  var date = bb.date
  var re = bb.Reviews
  if (index > inPre && index < inNex) {
    rew +=
      "\n\n<b>Review</> #" +
      no +
      "\n<b>👤 Name:</> " +
      name +
      "\n📅 <b>Date: </><code>" +
      date +
      "</>\n🪼 <b>Review:</> " +
      re +
      "\n<b>-----------------------------------------------</>"

    revieIndex = revie[index]
    if (index < inVex) {
      var keyboardRow = 0
    } else if (index < inNex) {
      var keyboardRow = 1
    }
  }

  if (inNex <= no) {
    var lolnext = lolnext + 1
  }
}

if (lolnext != 0) {
  var keyboardRow = keyboardRow + 1
  inlkey[keyboardRow].push({
    text: "◀️Previous",
    callback_data: "/swastik " + pre
  })
  inlkey[keyboardRow].push({
    text: "Next▶️",
    callback_data: "/swastii " + nex + ""
  })
} else {
  var keyboardRow = keyboardRow + 1
  inlkey[keyboardRow].push({
    text: "◀️Previous",
    callback_data: "/swastik " + pre
  })
}
var ttxt = "<b>See Here All Users Review</>" + rew + ""
Api.editMessageText({
  message_id: request.message.message_id,
  text: ttxt,
  parse_mode: "html",
  reply_markup: { inline_keyboard: inlkey }
})

