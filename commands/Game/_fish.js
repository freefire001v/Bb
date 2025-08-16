/*CMD
  command: /fish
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
var fish = spl[1]
var add = parseInt(am) + 1
var min = parseInt(am) - 1
var multi = am * 2
var div = am / 2
var bal = Libs.ResourcesLib.userRes("balance")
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
var mm = User.getProperty("game")
var tt = `🏦 <i>Available Balance:</> <b>${bal.value().toFixed(3)} ${cur}</>

➡️ <i>Bet For Selected Fish:</> ${fish}

💰 <i>Bet For Selected Money:</> <b>${am} ${cur}</>`

var buton = [
  [
    { text: "Max", callback_data: "/fish " + bal.value() + "-" + fish },
    { text: "+1", callback_data: "/fish " + add + "-" + fish },
    { text: "-1", callback_data: "/fish " + min + "-" + fish }
  ],
  [
    { text: "Min", callback_data: "/fish 1-" + fish },
    { text: "×2", callback_data: "/fish " + multi + "-" + fish },
    { text: "÷2", callback_data: "/fish " + div + "-" + fish }
  ],
  [
    { text: "🐟", callback_data: "/fish " + am + "-🐟" },
    { text: " 🐋", callback_data: "/fish " + am + "-🐋" },
    { text: " 🐡", callback_data: "/fish " + am + "-🐡" },
    { text: " 🐠", callback_data: "/fish " + am + "-🐠" }
  ],
  [
    { text: "⬅️ Back", callback_data: "/game" },
    { text: "🎮 Play Game", callback_data: "/fishes " + am + "-" + fish }
  ]
]

Api.editMessageText({
  message_id: mm,
  text: tt,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: buton }
})

