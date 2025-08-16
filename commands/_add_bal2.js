/*CMD
  command: /add_bal2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var admin = Bot.getProperty("adminID")
if (user.telegramid == admin) {
  function isNumeric(n) {
    return !isNaN(parseFloat(n)) && isFinite(n)
  }
  var value = message
  if (!isNumeric(value)) {
    Bot.sendMessage("*📛 Invaild value. Enter only numeric value. Try again*")
    Bot.runCommand("/add_bal2")
    return
  }
  let free = new Date().toLocaleString("en-US", {
    timeZone: "Asia/kolkata"
  })
  let od = Bot.getProperty("order id")
  let odr = od.slice(0, 6)
  let dt = Libs.DateTimeFormat.format(free, "dd-mm-yyyy")
  let tm = Libs.DateTimeFormat.format(free, "h:MM:ss")
  let us = Bot.getProperty("user_name")
  let am = Bot.getProperty("amount")
  let amount = parseFloat(message)
  let tgid = User.getProperty("editid")
  let cur = Bot.getProperty("cur")
  let bal = Libs.ResourcesLib.anotherUserRes("balance", tgid)
  bal.add(amount)
  Bot.sendMessage("💰Amount Added Successfully.\n\nDetails Below")
  Api.sendMessage({
    chat_id: tgid,
    text: "*➕ Balance Added :* " + value + " " + cur + "",
    parse_mode: "Markdown"
  })
  /*Api.sendMessage({
    chat_id: Bot.getProperty("Chan"),
    text:
      "<b>❤️ New Deposit Received ❤️\n\n👷User: " +
      us +
      " Have Deposited:\n\n💴 Paid Amount: " +
      am +
      " INR\n\n💎 Gained: " +
      am +
      " " +
      Bot.getProperty("cur") +
      " 💎\n\n📎 Transaction ID: </b><code>" +
      odr +
      "********</code>\n\n<b>✨ Through UPI (Manual) :</b> UPI\n\n<b>⏰️ Time :</b> " +
      dt +
      " " +
      tm +
      "\n\n🤩 <i>Get Now Your Advanced Phps & Codes Here</i>\n➡️ @" +
      bot.name +
      "",
    parse_mode: "html"
  })*/

  Bot.sendMessage(
    "*🆔 User Id :-* " +
      tgid +
      "\n\n*💰Amount Added:- *" +
      amount +
      "\n\n💰 Balance   :- " +
      bal.value()
  )
} else {
  Bot.sendMessage(" ")
}

