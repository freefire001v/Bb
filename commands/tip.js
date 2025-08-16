/*CMD
  command: tip
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: tip
  group: 
CMD*/

if (chat.chat_type != "private") {
  function find() {
    Bot.sendMessage("*⚠️ Incorrect Format use*\n\n`[tip] [Amount]`", {
      is_reply: true
    })
  }

  try {
    if (!params) {
    }
    let receive = params.split(" ")
    var amo = receive[0]
    var newamo = amo * 1
    var cur = Bot.getProperty("cur")
    var adm = Bot.getProperty("adminID")
  } catch (err) {
    find()
    return
  }
  if (newamo < 1) {
    return
  }

  if (amo.includes("-")) {
    return
  }

  if (amo.includes("+")) {
    return
  }
  if (amo.includes("×")) {
    return
  }
  if (amo.includes("÷")) {
    return
  }
  if (amo.includes(".")) {
    return
  }
  function isNumeric(n) {
    return !isNaN(parseFloat(n)) && isFinite(n)
  }

  if (!isNumeric(amo)) {
    return
  }
  if (!user) {
    return
  }

  if (!message) {
    return
  }

  if (!request.reply_to_message) {
    return
  }

  if (request.reply_to_message.from.username == bot.name) {
    Bot.sendMessage("❌ I Don't Need Your " + cur + " 😅", { is_reply: true })
    return
  }

  if (request.sender_chat && request.sender_chat.type == "channel") {
    Bot.sendMessage("❌ You can't Tip " + cur + " As A Channel!", {
      is_reply: true
    })
    return
  }

  if (
    request.reply_to_message.sender_chat &&
    request.reply_to_message.sender_chat.type == "channel"
  ) {
    Bot.sendMessage("❌ You can't Tip " + cur + " To A Channel.", {
      is_reply: true
    })
    return
  }

  let to_msg = request.reply_to_message.message_id

  var info = "balance"
  let res = Libs.ResourcesLib.userRes("" + info + "")

  if (res.value() < newamo) {
    Bot.sendMessage(
      "⚠️* Insufficient Balance!*_ Need atleast " +
        newamo +
        " " +
        cur +
        "_\n\n💵* Your Balance:*_ " +
        res.value() +
        " " +
        cur +
        "_",
      { is_reply: true }
    )
    return
  }

  var anoid = "" + request.reply_to_message.from.id + ""
  if (anoid == user.telegramid) {
    Bot.sendMessage("*😂 You Can't Tip Your Self..*", { is_reply: true })
    return
  }
  var myid = user.telegramid
  let resA = Libs.ResourcesLib.anotherUserRes("" + info + "", anoid)
  resA.add(parseFloat(newamo))
  let resB = Libs.ResourcesLib.anotherUserRes("" + info + "", myid)

  resB.remove(parseFloat(newamo))

  var tp = Bot.getProperty("tip_al" + anoid, "🔔")
  var usu = request.reply_to_message.from.username
  if (!usu) {
    var usern =
      "<a href='tg://user?id=" +
      anoid +
      " '>" +
      request.reply_to_message.from.first_name +
      "</a>"
  } else {
    var usern = "@" + usu
  }
  if (!user.username) {
    var usernamei =
      "<a href='tg://user?id=" +
      user.telegramid +
      " '>" +
      user.first_name +
      "</a>"
  } else {
    var usernamei = "@" + user.username
  }

  var prefix = "+"
  var nam = Libs.commonLib.getLinkFor(user)
  Api.sendChatAction({
    action: "typing"
  })
  Api.sendChatAction({
    action: "typing"
  })
  Bot.sendMessage(
    "*🎉 Congratulations*, You Have Just Get *" +
      prefix +
      "" +
      newamo +
      " " +
      cur +
      "*",
    { reply_to_message_id: to_msg }
  )
  Api.sendMessage({
    text:
      "" +
      usernamei +
      " > " +
      usern +
      " <b>" +
      prefix +
      "" +
      newamo +
      " " +
      cur +
      "</>",
    parse_mode: "HTML"
  })
  if (adm == user.telegramid) {
  } else {
    Bot.sendMessage(
      "*💵 Your Balance:* " + res.value().toFixed(3) + " *" + cur + "*",
      { is_reply: true }
    )
  }
  if (tp == "🔔") {
    Api.sendMessage({
      chat_id: anoid,
      text:
        "<b>🥰 You Got</> <code>" +
        amo +
        "</> <b>" +
        cur +
        " from </>" +
        usernamei +
        "",
      parse_mode: "html"
    })
  }
}

