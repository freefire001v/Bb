/*CMD
  command: /UPI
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

if (chat.chat_type != "private") {
  Bot.sendMessage("_Open me in private_")
  return
}

var key = Bot.getProperty("Chan")
var dp = Libs.ResourcesLib.anotherChatRes("totaldeposit", "global")
if (!content) {
  return
}
var data = JSON.parse(content)
var id = data.ORDERID
var stat = data.STATUS
var jiju = data.GATEWAYNAME
var resp = data.RESPMSG
var used = data.PAYMENTMODE
var vl = data.TXNAMOUNT
var val = parseFloat(vl)
let time = new Date().toLocaleString("en-US", {
  timeZone: "Asia/kolkata"
})
var bon = Bot.getProperty("INOffer",1)
if (!bon) {
  var bon = "1"
}
var ad = parseFloat((val * 1) / 1)
var add = ad * parseFloat(bon)
var ss = parseFloat(1)

var des = ss * parseFloat(bon)
var hh = ""
if (des != 1) {
  hh +=
    "\n🤩 <b>Offer Active </b>» <i>Deposit and Get ×" + bon + " Amount!!</i>\n"
}

if (stat == "TXN_SUCCESS" && resp == "Txn Success") {
  var qrtrs = Bot.getProperty("qrTrans")
  var qrt = qrtrs ? qrtrs : []
  if (!qrt.includes(id)) {
    qrt.push(id)
    Bot.setProperty("qrTrans", qrt, "json")
    var addn = 0.25 * val
    var adl = add
    var banda = Libs.commonLib.getLinkFor(user)
    let balance = Libs.ResourcesLib.userRes("balance")
    balance.add(+add)
    Api.editMessageCaption({
      message_id: User.getProperty("dep"),
      caption:
        "<b>🔥 Your Deposit Completed\n\n 🪙Type - INR \n\n💴 Amount : " +
        val +
        " INR\n❤ Gained : " +
        adl +
        " GEMS 💎</>",
      parse_mode: "html",
      disable_web_page_preview: true,
      reply_markup: {
        inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/deposit" }]]
      }
    })

    var cur = Bot.getProperty("cur")
    var good = id.slice(0, 6)
    Api.sendPhoto({
      chat_id: key,
      photo: "https://t.me/sourcify0/17",
      caption:
        "*🚀 New Deposit Received 🚀*\n━━━━━━━━━━━━━━━━━━\n*👷User:* " +
        user.first_name +
        "\n*💲Amount:* " +
        val +
        " *INR\n➕ Balance Added:* " +
        add +
        " *" +
        cur +
        "\n⛓ Transaction ID:* `" +
        good +
        "***********`\n━━━━━━━━━━━━━━━━━━\n*➡️ Deposit Again @" +
        bot.name +
        "*",
      parse_mode: "Markdown"
    })
    dp.add(1)
  } else {
    Api.editMessageCaption({
      message_id: User.getProperty("private"),
      caption: "<b>❌ One Id Can Be Used One Time Only...</>",
      parse_mode: "html",
      disable_web_page_preview: true,
      reply_markup: {
        inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/deposit" }]]
      }
    })
  }
} else {
  Api.editMessageCaption({
    message_id: User.getProperty("dep"),
    caption: "<b>❌ Wrong Order Id...</>",
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/deposit" }]]
    }
  })
}

