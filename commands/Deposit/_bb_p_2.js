/*CMD
  command: /bb_p_2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Api.deleteMessage({ message_id: request.message_id })
var value = message
function isNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n)
}
var cur = Bot.getProperty("cur")
var tp =
  "https://t.me/BBPointBot?start=req1696-" + message + "-points-to-1789993737"
if (!isNumeric(value)) {
  var tt = "*📛 Invaild value. Enter only numeric value. Try again*"
  return
  //Bot.run({
  // command: "/payBB"
  //})
  return
} else if (message < 5) {
  var tt = "*Minimum Exchange is 5 BB💎*"
  return
} else User.setProperty("bb", tp)
//Bot.run({command:""
//})
var bon = Bot.getProperty("bb_offer")
if (!bon) {
  var bon = "1"
}

var tpp = (message * 1) / 5
var ta = tpp * parseFloat(bon)

var button = [
  [{ text: "💶 Pay Now", url: tp }],
  [{ text: "⬅️ Return", callback_data: "/deposit" }]
]

var tt =
  "*💶 Your Payment Link is Ready, You have to Pay* " +
  message +
  "* BB💎*" +
  "\n\n" +
  "_ You will Get " +
  ta +
  " " +
  cur +
  "" +
  "_"
Api.editMessageCaption({
  message_id: User.getProperty("dep"),
  caption: tt,
  parse_mode: "markdown",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: button }
})

