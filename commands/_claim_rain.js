/*CMD
  command: /claim_rain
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

var rain = Bot.getProperty(params)
if (!rain) {
  Bot.sendMessage("*⭕ Invalid Rain Id*")
  return
}
var amo = rain.per_mem
var us = rain.total_user
var cr = rain.rain_creator
var balance = Libs.ResourcesLib.userRes("balance")
var cur = Bot.getProperty("cur")
var mm = request.message.message_id
if (!user.username) {
  var usern =
    "<a href='tg://user?id=" +
    user.telegramid +
    " '>" +
    user.first_name +
    "</a>"
} else {
  var usern = "@" + user.username
}
var clm = Libs.ResourcesLib.anotherChatRes("ClaimerBhai", params)
var nn = Bot.getProperty("Claim_Rain" + params)

if (clm.value() == us) {
  var txt = cr + "  <b>🧼 Your Rain Claimed All Members.</>\n\n" + nn
  Api.editMessageText({
    message_id: mm,
    text: txt,
    parse_mode: "html"
  })
} else {
  var alr = User.getProperty("Already_Claim" + params)
  if (alr == "already") {
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "🙌 You Have Already Claimed This Rain.",
      show_alert: true
    })
    return
  }
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "✅ You Have Successfully Claimed Rain.",
    show_alert: true
  })
  clm.add(1)
  balance.add(+amo)
  Bot.editInlineKeyboard(
    [
      [
        {
          title: " 💦 Claim Rain (" + clm.value() + "/" + us + ")",
          command: "/claim_rain " + params
        }
      ]
    ],
    mm
  )
  if (nn == undefined || !nn) {
    var newh = "\n <b>" + clm.value() + ".</> " + usern + " "
    Bot.setProperty("Claim_Rain" + params, newh, "string")
  } else {
    var nwh = "\n <b>" + clm.value() + ".</> " + usern + " "
    var toal = nn + nwh
    Bot.setProperty("Claim_Rain" + params, toal, "string")
  }
  User.setProperty("Already_Claim" + params, "already")
}

