/*CMD
  command: Gift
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

if (chat.chat_type != "private") {
  function find() {
    Bot.sendMessage("*⚠️ Incorrect Format use*\n\n`[Gift] [Amount]`", {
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
    Bot.sendMessage("❌ I Don't Need Your " + cur + " As A Gift😅", {
      is_reply: true
    })
    return
  }

  if (request.sender_chat && request.sender_chat.type == "channel") {
    Bot.sendMessage("❌ You can't send Gift " + cur + " As A Channel!", {
      is_reply: true
    })
    return
  }

  if (
    request.reply_to_message.sender_chat &&
    request.reply_to_message.sender_chat.type == "channel"
  ) {
    Bot.sendMessage("❌ You can't Send Gift " + cur + " To A Channel.", {
      is_reply: true
    })
    return
  }

  let to_msg = request.reply_to_message.message_id
  let res = Libs.ResourcesLib.userRes("balance")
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
  var anoid = request.reply_to_message.from.id
  if (anoid == user.telegramid) {
    Bot.sendMessage("*😂 You Can't Send Gift Your Self..*", { is_reply: true })
    return
  }
  var usern =
    "<a href='tg://user?id=" +
    anoid +
    " '>" +
    request.reply_to_message.from.first_name +
    "</a>"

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
  var resA = Libs.ResourcesLib.anotherUserRes("balance", user.telegramid)
  var rrid = generateCaptchaText(3)
  var rn = Libs.Random.randomInt(0, 999999)
  var rr = rrid + "" + user.id + "" + rn
  resA.add(-newamo)
  var st = {
    gift_sender: usernamei,
    gifter_id: anoid,
    gifter_name: usern,
    gift_amount: newamo,
    reply_id: to_msg, 
    chat_id: request.chat.username
  }
  Bot.setProperty("Gift" + rr, st)
  Api.sendMessage({
    chat_id: anoid,
    text: "🎁 " + usernamei + " <b>Has Been Gifted You.</>",
    parse_mode: "html",
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "🎁 More Details",
            url: "https://t.me/" + request.chat.username + "/" + to_msg + ""
          }
        ]
      ]
    }
  })
  Api.sendMessage({
    text: "🎁 " + usernamei + " <b>Has Been Gifted</> " + usern + "",
    parse_mode: "html",
    reply_markup: {
      inline_keyboard: [
        [{ text: "✉️ Claim Gift", callback_data: "/claim_gift " + rr }]
      ]
    }
  })
}

