/*CMD
  command: /panelwithdraw#124
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Seller Panel

  <<ANSWER
*How many <cur> You want to Withdraw?
*_
<cur> will be added to Your Account!_
  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

function isNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n)
}

if (!isNumeric(message)) {
  Bot.sendMessage("❌ Send a valid number")

  return
}

var msg = parseInt(message)
let b1 = Libs.ResourcesLib.userRes("sc")
var key = Bot.getProperty("Chan")
var cur = Bot.getProperty("cur")

if (msg > b1) {
  Bot.sendMessage(
    "*You do not have enough " +
      cur +
      " to withdraw.\nYou have only " +
      b1.value() +
      " " +
      cur +
      "*"
  )
  return
}

let b2 = Libs.ResourcesLib.userRes("balance")
b1.remove(msg)
b2.add(msg)
Bot.sendMessage(
  "💛* Successful Withdrawal!*\n\n" +
    message +
    " " +
    cur +
    " Added to Your Account Balance!",
  { is_reply: true }
)
Api.sendMessage({
  chat_id: key,
  text:
    "*🥳 New User Converted Balance 🥳!!\n\n▪️ Status = Done✅\n▪️ User =*  " +
    user.first_name +
    "\n*▪️ User ID =* `" +
    user.telegramid +
    "`\n▪️ *Amount =* `" +
    message +
    "` " +
    cur +
    "\n*🕒 Balance added✓\n\n🤩 Buy Your Premium Script Here \n➡️@" +
    bot.name +
    "*",
  parse_mode: "markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🛒 Become Seller Now", url: "https://t.me/" + bot.name }]
    ]
  }
})

