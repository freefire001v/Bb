/*CMD
  command: /me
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

Api.deleteMessage({ message_id: request.message_id })
Api.sendChatAction({
  action: "typing"
})
var profile = User.getProperty("profile")
if (!profile) {
  var ph = "https://t.me/sourcify0/18"
} else {
  var ph = profile
}
let sc = Libs.Random.randomInt(10,90)

var tgid = user.telegramid
var name = user.first_name
var username = user.username
var sl = User.getProperty("Seller_Hai")
var sl = Bot.getProperty("Seller_Panel")
var sell = Bot.getProperty("File" + user.telegramid)
var level = Libs.ResourcesLib.anotherUserRes("level", tgid)
var cur = Bot.getProperty("cur")
var balance = Libs.ResourcesLib.anotherUserRes("balance", tgid)
var bal = Libs.ResourcesLib.userRes("sc")
var sold = Libs.ResourcesLib.userRes("sold")
var wn = Libs.ResourcesLib.userRes("warn")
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
for (var index in sell) {
  var no = parseInt(index) + 1
  if (!sl || sl == undefined || sl == null) {
    var ssl = ""
  } else {
    var ssl = `<b>💎 Panel Balance:</> <code>${bal
      .value()
      .toFixed(3)}</> <b>${cur}</>

<b>🛒 You have Sold:</> ${sold.value()} <b>Stuff(s) in Total!</>

<b>🔥Total Php Added On ${bb} :</> ${no}`
  }
}
var tt = `<b>👤 Name :</> ${name}
  
<b>⛓ User Link :</> ${nam}
  
<b>🆔 User ID :</> <code>${tgid}</>

<b>💵 Balance :</> <code>${balance.value().toFixed(3)}</> <b>${cur}

<b>⚠️ Total Warnings :</> ${wn.value()}

⚔️ Level :</> ${level.value()}/1000 <b>Completed

📢 <b>Member Of ${bb} :</> ${uss}

<b>🚯 Banned In ${bb} :</> ${ban}

📚 Total Script purchsed :</> <code>${sc}</>

`

Api.sendPhoto({
  photo: ph,
  caption: tt,
  parse_mode: "html",
  disable_web_page_preview: true
})

