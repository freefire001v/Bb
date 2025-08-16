/*CMD
  command: /deploy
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

if (Bot.getProperty("adminID") == user.telegramid) {
  var txt = request.reply_to_message.text
  User.setProperty("token", txt)
  HTTP.get({
    url: "https://api.telegram.org/bot" + txt + "/getMe",
    success: "/add_bot3"
  })
  return
}

