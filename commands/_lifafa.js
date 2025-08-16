/*CMD
  command: /lifafa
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
    Bot.sendMessage(
      "*⚠️ Incorrect Format use*\n\n`[/lifafa] [Amount] [No. Of Users]`",
      {
        is_reply: true
      }
    )
  }

  try {
    if (!params) {
    }
    let receive = params.split(" ")
    var amo = receive[0]
    var newamo = amo * 1
    var clus = receive[1]
    var totalamo = newamo * clus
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
  if (clus.includes("-")) {
    return
  }
  if (clus.includes("+")) {
    return
  }
  if (clus.includes("×")) {
    return
  }
  if (clus.includes("÷")) {
    return
  }
  if (clus.includes(".")) {
    return
  }
  function isNumeric(n) {
    return !isNaN(parseFloat(n)) && isFinite(n)
  }

  if (!isNumeric(amo)) {
    return
  }

  if (!isNumeric(clus)) {
    return
  }
  if (clus >= 1 && clus <= 50) {
    let res = Libs.ResourcesLib.userRes("balance")
    var adm = Bot.getProperty("adminID")
    if (res.value() < totalamo) {
      Bot.sendMessage(
        "⚠️* Insufficient Balance!*_ Need atleast " +
          totalamo +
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
    var rrid = generateCaptchaText(4)
    var rn = Libs.Random.randomInt(0, 999999)
    var rr = rrid + "" + user.id + "" + rn
    if (!user.username) {
      var usern =
        "<a href='tg://user?id=" +
        chat.chatid +
        " '>" +
        user.first_name +
        "</a>"
    } else {
      var usern = "@" + user.username
    }
    var st = { total_user: clus, per_mem: newamo, rain_creator: usern }
    Bot.setProperty(rr, st)
    Api.deleteMessage({ message_id: request.message_id })
    var usn = "<a href='tg://user?id=" + user.telegramid + " '>Your</a>"
    Api.sendMessage({
      text:
        "🥳 <b>Hurrah!</> " +
        usn +
        " Rain Has Been Successfully Made. \n\n<b>🤑 Per User Amount:</> " +
        newamo +
        " <b>" +
        cur +
        "</>\n\n<b>👤 Total Claimer:</> " +
        clus +
        "",
      parse_mode: "html",
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "💦 Claim Rain (0/" + clus + ")",
              callback_data: "/claim_rain " + rr
            }
          ]
        ]
      }
    })
    res.add(-totalamo)
  } else {
    Bot.sendMessage(
      "😕 *Oh!* Something Went Wrong.\n\nYou Can Make Rain For Minimum *1 Member* And Maximum *50 Member*",
      { is_reply: true }
    )
  }
}

