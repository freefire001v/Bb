/*CMD
  command: /swastik 1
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

var revie = Bot.getProperty("ReviewsJsonList")
if (!revie) {
  Bot.sendMessage("*😔 No Review Added At This Bot*")
  return
}

var inlkey = [[]]
var revieIndex
inlkey[1] = []
inlkey[2] = []
inlkey[3] = []

var loooo = "0"
var lolnext = parseInt(loooo)

var rew = ""
for (var index in revie) {
  var no = parseInt(index) + 1
  var ne = revie[index].name
  var bb = Bot.getProperty("reviews" + ne)
  var name = bb.name
  var date = bb.date
  var re = bb.Reviews
  if (no <= 9) {
    var nos = "0" + no
  } else {
    var nos = no
  }
  if (index < 10) {
    rew +=
      "\n\n<b>Review</> #" +
      nos +
      "\n<b>👤 Name:</> " +
      name +
      "\n📅 <b>Date: </><code>" +
      date +
      "</>\n🪼 <b>Review:</> " +
      re +
      "\n<b>-----------------------------------------------</>"

    revieIndex = revie[index]
    if (index < 5) {
      var keyboardRow = 0
    } else if (index < 10) {
      var keyboardRow = 1
    }
  } else if (index > 9) {
    var lolnext = lolnext + 1
  }
}
if (lolnext != 0) {
  var keyboardRow = keyboardRow + 1
  inlkey[keyboardRow].push({
    text: "Next▶️",
    callback_data: "/swastik 2"
  })
}
var ttxt = "<b>See Here All Users Review</>" + rew + ""
Api.editMessageText({
  message_id: request.message.message_id,
  text: ttxt,
  parse_mode: "html",
  reply_markup: { inline_keyboard: inlkey }
})

