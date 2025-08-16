/*CMD
  command: /onTxSuccess
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!options) {
  Bot.sendMessage("*😡 Don't Run Manually*")
  return
}
if (options.status == 100) {
  var am = options.transaction.amount
  var cur = options.transaction.coin
  var hash = options.transaction.txId
  var cu = cur.toUpperCase()
  var co = Bot.getProperty("cryptoOFFER", 1)
  var key = Bot.getProperty("Chan")
  var curr = Bot.getProperty("cur")
  if (cur == "trx") {
    var trans = "<a href='https://tronscan.org/#/transaction/'" +
    hash +
    ">" +
    hash +
    "</a>"
  } else {
    var trans = "<a href='https://dogechain.info/tx/'" +
    hash +
    ">" +
    hash +
    "</a>"
  }
  var amm = am * co * 4
  var txt =
    "🤩<b> Your Funds Successfully Received : \n\n💵 Amount:</> <code>" +
    am +
    "</> <b>" +
    cu +
    "\n\n➕ <b>Balance Added:</> " +
    amm +
    " <b>" +
    curr +
    "\n\n</>⛓ Transaction ID:</> " +
    trans
  var bal = Libs.ResourcesLib.userRes("balance")
  bal.add(+amm)

  Api.sendMessage({
    text: txt,
    parse_mode: "html",
    disable_web_page_preview: true
  })
  var inff = "" + user.first_name + ""
  var syso =
    "<b>🚀 New Deposit Received 🚀\n━━━━━━━━━━━━━━━━━━\n👷User:</> " +
    inff +
    "\n<b>💲Amount:</> " +
    am +
    " <b>" +
    cu +
    "\n➕ Balance Added:</> " +
    amm +
    " <b>" +
    curr +
    "\n🆔 Transaction ID:</>\n" +
    trans +
    "\n━━━━━━━━━━━━━━━━━━\n<b>➡️ Deposit Again @" +
    bot.name +
    "</>"
  Api.sendMessage({
    chat_id: key,
    text: syso,
    parse_mode: "markdown",
    disable_web_page_preview: true
  })
  var rn = Libs.Random.randomInt(0.1, 5)
  var level = Libs.ResourcesLib.userRes("level")
  level.add(rn)
  return
}

