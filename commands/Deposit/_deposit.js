/*CMD
  command: /deposit
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 💎 deposit
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var mes_id = User.getProperty("dep")
var dp = Bot.getProperty("dp_st")
if (dp == "✅") {
  var ph = "https://t.me/ddddddd7890/45"
  var co = Bot.getProperty("cryptoOffer", 1)
  var ino = Bot.getProperty("INROffer", 1)
  var bbo = Bot.getProperty("BBOffer", 1)
  var cur = Bot.getProperty("cur")
  if (ino > 1) {
    var off =
      "<b>🤩 Offer Active »</> <i>Deposit through paytm and Get ×" +
      ino +
      " Amount!! </>"
  } else {
    var off = ""
  }
  if (bbo > 1) {
    var offf =
      "<b>🤩 Offer Active »</> <i>Deposit through BB Point and Get ×" +
      bbo +
      " Amount!! </>"
  } else {
    var offf = ""
  }
  if (co > 1) {
    var offff =
      "<b>🤩 Offer Active »</> <i>Deposit through CRYPTO and Get ×" +
      co +
      " Amount!! </>"
  } else {
    var offff = ""
  }
  var inr = 1 * 1 * ino
  var cry = 4 * 1 * co
  var bb = 1 * 1 * bbo
  var tt = `<b>👋 Welcome!</>
<i>Here You Can Add Funds To Your Balance!</>

<b> ✨ 1 INR = ${inr} ${cur}
 ✨ 1 TRX = ${cry} ${cur}
 ✨ 1 DOGE = ${cry} ${cur}
 ✨ 5 BB Point = ${bb} ${cur}</>

➕ Select Deposit Method, All deposits will be converted to <b>${cur}</>

${off}
${offf}
${offff}`
  var buton = [
    [
      { text: "🦊 TRX", callback_data: "/dep trx" },
      { text: "🐶 DOGE", callback_data: "/dep doge" },
      { text: "🐧 INR", callback_data: "/inr" }
    ],
    [
      { text: "💎 BB Point", callback_data: "/bb_p" },
      { text: "🔘 Redeem Code", callback_data: "/redeem_code" }
    ]
  ]
  if (!request.data) {
    /*Api.deleteMessage({ message_id: request.message_id })*/
    Api.deleteMessage({ message_id: mes_id })
    Api.sendPhoto({
      photo: ph,
      caption: tt,
      parse_mode: "html",
      on_result: "/dep_msg",
      disable_web_page_preview: true,
      reply_markup: { inline_keyboard: buton }
    })
  } else {
    Api.editMessageMedia({
      message_id: mes_id,
      media: {
        type: "photo",
        media: ph,
        caption: tt,
        parse_mode: "html"
      },
      disable_web_page_preview: true,
      reply_markup: { inline_keyboard: buton }
    })
  }
} else {
  Bot.sendMessage("*🚯 Deposit Has Been Currently Disabled..*")
}

