/*CMD
  command: /profile
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Group Help

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var adm = Bot.getProperty("adminID")
if (adm == user.telegramid) {
  Api.deleteMessage({ message_id: request.message_id })
  let tgid = request.reply_to_message.from.id
  var name = request.reply_to_message.from.first_name
  var username = request.reply_to_message.from.username
  var level = Libs.ResourcesLib.anotherUserRes("level", tgid)
  var cur = Bot.getProperty("cur")
  var balance = Libs.ResourcesLib.anotherUserRes("balance", tgid)
  var us = Bot.getProperty("Chat" + tgid)
  var bn = Bot.getProperty("Ban" + tgid)
  if (bn == false || !bn) {
    var ban = "No"
  } else {
    var ban = "Yes"
  }
  if (!us) {
    var uss = "No"
  } else {
    var uss = "Yes"
  }
  var phpsbuy = Libs.ResourcesLib.anotherUserRes("phpsbuy", tgid)
  if (!username) {
    var nam = "<a href='tg://user?id=" + tgid + " '>" + name + "</a>"
  } else {
    var nam = "@" + username
  }
  var bb = "<a href = 'https://t.me/" + bot.name + "'>Bot</a>"
  var tt = `<b>👤 Name :</> ${nam}
  
<b>🆔 User ID :</> <code>${tgid}</>

<b>💵 Balance :</> <code>${balance.value()}</> <b>${cur}

⚔️ Level :</> 0/1000 <b>Completed

📢 <b>Member Of ${bb} :</> ${uss}

<b>🚯 Banned In ${bb} :</> ${ban}

📚 Total Script purchsed :</> <code>${phpsbuy.value()}</>`

  Api.sendMessage({
    text: tt,
    parse_mode: "html",
    disable_web_page_preview: true
  })

  return
}

