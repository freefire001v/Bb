/*CMD
  command: /claim_gift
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

var gift = Bot.getProperty("Gift" + params)
if (!gift) {
  Bot.sendMessage("*⭕ Invalid Gift Id*")
  return
}
var creator = gift.gift_sender
var id = gift.gifter_id
var name = gift.gifter_name
var amo = gift.gift_amount
var msg = gift.reply_id
var linkk = gift.chat_id
var cur = Bot.getProperty("cur")
var res = Libs.ResourcesLib.anotherUserRes("balance", id)
var al = Bot.getProperty("Gift_Claim_Already" + params)
if (id == user.telegramid) {
  if (al == "already") {
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "♐ You Have Already Claimed Gift.",
      show_alert: true
    })
  } else {
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "✅ You Have Successfully Claimed Gift.",
      show_alert: true
    })
    res.add(+amo)
    Api.editMessageText({
      message_id: request.message.message_id,
      text:
        "♨️ " +
        creator +
        " <b>Your Gift Has Been Claimed</> " +
        name +
        "\n\n💰 <b>Amount:</> " +
        amo +
        " <b>" +
        cur +
        "</>",
      parse_mode: "html"
    })
    Bot.setProperty("Gift_Claim_Already" + params, "already")
    Api.sendMessage({
      chat_id: id,
      text: "💰 <b>You Have Successfully Claimed Gift</>",
      parse_mode: "html",
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "🎁 More Details",
              url: "https://t.me/" + linkk + "/" + msg + ""
            }
          ]
        ]
      }
    })
  }
} else {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "🤚 Hang On! This Gift Not For You.",
    show_alert: true
  })
}

