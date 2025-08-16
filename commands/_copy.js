/*CMD
  command: /copy
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Send Anything

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let ad = Bot.getProperty("admin_chat")
if (ad= user.telegramid) {
  var broadcast = Bot.getProperty("Broadcast")

  for (var i in broadcast) {
    HTTP.post({
      url: "https://api.telegram.org/bot" + bot.token + "/copyMessage",
      body: JSON.stringify({
        chat_id: broadcast[i],
        from_chat_id: user.telegramid,
        message_id: request.message_id
      })
    })
  }
  return
}
var notAdminText = "<i>⚠️ You are not admin of @" + bot.name + ".</i>"

Api.sendMessage({
  text: notAdminText,
  parse_mode: "html"
})

