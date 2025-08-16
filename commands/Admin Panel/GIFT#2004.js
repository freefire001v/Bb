/*CMD
  command: GIFT#2004
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Admin Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var adm = Bot.getProperty("adminID")
Api.deleteMessage({ message_id: request.message_id })
var key = Bot.getProperty("Chan")
var mm = User.getProperty("private")
var characters =
  "1234567890ABCDEFGHIJKLUVWXYZ12345678901234567890123456789012345678901234567890"
function generateString(length) {
  let result = ""
  const charactersLength = characters.length
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength))
  }
  return result
}

if (user.telegramid == adm) {
  if (message == "/gen") {
    var rr = generateString(12)
    var formattedResult =
      rr.substr(0, 4) + "-" + rr.substr(4, 4) + "-" + rr.substr(8, 4)
  } else {
    var rr = message
    var formattedResult = rr
  }
  Api.editMessageText({
    message_id: mm,
    text: "<b>✅ Redeem Code Has Been Sent In " + key + ". </>",
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: "⬅️ Back", callback_data: "/user_setting" }]]
    }
  })
  Bot.setProperty("gift", formattedResult, "string")
  let b = Bot.getProperty("gift")
  var options = { myData: b }
  Bot.runCommand("GIFT#3004", options)
} else {
  Bot.sendMessage("Unauthorized access.")
}

