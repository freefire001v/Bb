/*CMD
  command: /file_get
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Auto Script

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var str = Bot.getProperty("Store_st")
var cd = User.getProperty("code_hai")
var dcmo = User.getProperty("code_amo")
var dci = User.getProperty("code_dis")
var mm = User.getProperty("buying")
if (dci == "already") {
  var tt = "<b>🍯 This Discount Code Already Used.</>"
  Api.editMessageText({
    message_id: mm,
    text: tt,
    parse_mode: "html",
    disable_web_page_preview: true
  })
  return
}
var pr = params.split("-")[0]
var ref = params.split("-")[1]
if (str == "✅") {
  var ff = Bot.getProperty("Uploaded" + pr)
  var php = ff.file_id
  var name = ff.file_name
  var prc = ff.file_prc
  var fix = ff.file_fixed
  var admin = ff.file_admin
  var ddd = (prc / fix) * 100
  var dd = 100 - ddd
  var com = (prc * 1) / 100
  var cur = Bot.getProperty("cur")
  var key = Bot.getProperty("Chan")
  var balance = Libs.ResourcesLib.userRes("balance")
  var numdp = Libs.ResourcesLib.anotherChatRes("total_buy", params)
  if (cd == true) {
    var dc = dcmo
    var prcc = parseInt(balance.value()) + parseInt(dcmo)
    var dcm =
      "\n\n<b>✅ Discount Code Applied\n\n🍯 Code:</> <code>" + dci + "</>\n\n"
  } else {
    var dc = "0"
    var prcc = balance.value()
    var dcm = "\n\n"
  }
  if (prc == 0 || prc < 0.001) {
    var cst = "<b>Free</>"
  } else {
    if (fix == prc || fix < prc) {
      var cst = "<b> " + prc + "</> <b>" + cur + "</>"
    } else {
      var cst =
        "<s>" +
        fix +
        "</> <i>" +
        prc +
        "</> <b>" +
        cur +
        "\n➡️ [ " +
        dd.toFixed(1) +
        "% Off On This Script ]</>"
    }
  }
  var st = Bot.getProperty("Status" + params)

  if (st == "On" || st == undefined) {
    if (prcc < prc) {
      Api.editMessageText({
        message_id: mm,
        text:
          "⚠️* Insufficient Balance!*_ Need atleast " +
          prc +
          " " +
          cur +
          "_\n\n💵* Your Balance:*_ " +
          prcc +
          " " +
          cur +
          "\n\n✅ Deposit Now To Buy It._",
        parse_mode: "Markdown"
      })
      return
    }
    balance.add(+dc)
    Bot.editMessage("Please Wait...... ", mm)
    Bot.setProperty("Dis" + dci, "already")
    var thxt =
      "<b>💻 New Script Purchase by</b> " +
      user.first_name +
      "\n\n" +
      "<i>🛍️ Bought:</> <b>" +
      name +
      "</b>\n\n" +
      "<i>💸 Cost:</i> " +
      cst +
      "" +
      dcm +
      "<i>🤩 Get Your Dream Script From Here</i>\n➡️ @" +
      bot.name +
      ""
    if (prc > 100 || prc == 100) {
      var val = (prc * 1) / 100
      Bot.sendMessage("*🎁 Bonus Added : " + val + " " + cur + "*")
    } else {
      var val = 0
    }
    Api.sendChatAction({
      chat_id: chat.chatid,
      action: "upload_document"
    })
    Api.sendDocument({
      document: php,
      caption:
        "✨*Your Script Is Ready\n\n😷 File Name : " +
        name +
        "\n\n💗 More Details From Here : " +
        key +
        "*",
      parse_mode: "markdown",
      disable_web_page_preview: true,
      reply_markup: {
        inline_keyboard: [[{ text: "❤️ Rate Us", callback_data: "/rateus" }]]
      }
    })
    balance.add(+val)
    balance.add(-prc)
    Api.sendMessage({
      chat_id: key,
      text: thxt,
      parse_mode: "html",
      disable_web_page_preview: true,
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "🛍 Click Here For More Info",
              callback_data: "/details_script " + pr
            }
          ]
        ]
      }
    })
    if (ref != user.telegramid) {
      Api.sendMessage({
        chat_id: ref,
        text:
          "😎 " +
          user.first_name +
          " <b>Has Bought Script Use Of Your Link. \n\n📚 Script Name:</> " +
          name +
          "\n\n<b>💵 Price:</> " +
          cst +
          "\n\n<b>💰 Your Commission:</> " +
          com +
          " <b>" +
          cur +
          "</>",
        parse_mode: "html"
      })
      Libs.ResourcesLib.anotherUserRes("balance", ref).add(+com)
    }
    Libs.ResourcesLib.anotherUserRes("sold", admin).add(1)
    Libs.ResourcesLib.anotherChatRes("userpayment", "global").add(1)
    numdp.add(+1)
    Api.sendMessage({
      chat_id: admin,
      text:
        "<b>🥳 Script Purchase Notification:</>\n\n🎉 " +
        user.first_name +
        " <b>Just Bought Your Script:</> <i>" +
        name +
        "\n\n💵 For:</> <b>" +
        prc +
        " " +
        cur +
        "\n\n➕ Balance Added: +" +
        prc +
        " " +
        cur +
        "!</>\n\n<i>⁉️ Reason: Because You're The Seller Of This Script: " +
        name +
        "</>",
      parse_mode: "html"
    })
  } else {
    Bot.sendMessage(
      "🛑* Currently You cannot Buy this Script*\n_Seller has Disabled it for Sell_"
    )
  }
} else {
  Bot.sendMessage("*🚯 Store Has Been Currently Disabled..*")
}

