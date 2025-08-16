/*CMD
  command: /fishes
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Game

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var spl = params.split("-")
var am = spl[0]
var fis = spl[1]
var add = parseInt(am) + 1
var min = parseInt(am) - 1
var multi = am * 2
var div = am / 2
var bal = Libs.ResourcesLib.userRes("balance")
var mm = User.getProperty("game")
var cur = Bot.getProperty("cur")
if (am < 1) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❕ Minimum Bet Is 1 " + cur + ".",
    show_alert: true
  })
  return
}
if (bal.value() < "" + am + "" && am != "0") {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❕ You Have No " + am + " " + cur + ".",
    show_alert: true
  })
  return
}

var fish = [
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠",
  "🐟",
  "🐋",
  "🐡",
  "🐠"
]
var ran = Libs.Random.randomInt(0, fish.length)
var result = fish[ran]
if (result == fis) {
  var tt = `🎉 <b>Congratulations,</> You Have Won The Game.
  
📟 <b>Result On:</> ${result}
  
➡️ <b>Balance Added:</> ${am} <b>${cur}</>`
  bal.add(+am)
} else {
  var tt = `🙇‍♀ <b>Oh! Sorry,</> You Have Lost The Game. 
  
📟 <b>Result On:</> ${result}
  
➡️ <b>Balance Cuted:</> ${am} <b>${cur}</>`
  bal.add(-am)
}
var buton = [[{ text: "⬅️ Back", callback_data: "/game" }]]
Api.editMessageText({
  message_id: mm,
  text: tt,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: buton }
})

