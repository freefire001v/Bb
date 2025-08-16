/*CMD
  command: /withdraw2in
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Withdraw 2
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var am = message
var upi = User.getProperty("wallet")
var mid = "" //put your mid
var mkey = "" //put your mkey
var guid = "" //put your guid
var channel = "@MissionProjects"
var balance = Libs.ResourcesLib.userRes("balance")
var payouts = Libs.ResourcesLib.anotherChatRes("payouts", "global")
function isNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n)
}
var value = am
if (!isNumeric(value)) {
  Bot.sendMessage("*📛 Invaild Amount Value. Enter A Valid Amount Value.*", {
    is_reply: true
  })
  return
}
if (am < 5) {
  Bot.sendMessage("🚫* Minimum Withdraw Amount Value Is ₹5.*", {
    is_reply: true
  })
  return
}
if (balance.value() < am) {
  Bot.sendMessage("❌* You Don't Have ₹" + am + " For Withdrawal.*", {
    is_reply: true
  })
  return
}
balance.remove(parseFloat(am))
payouts.add(parseFloat(am))
HTTP.get({
  url:
   "https://full2sms.in/api/v2/payout?mid=" +
    mid +
    "&mkey=" +
    mkey +
    "&guid=" +
    guid +
    "&type=upi&amount=" +
    am +
    "&upi=" +
    upi +
    "&info=Testing"
})
Bot.sendMessage(
  "*✅ Withdrawal Requested Successfully\n\n💳 Transaction Details = \n 💰Amount = " +
    am +
    " INR\n💼 Wallet = " +
    upi +
    "\n\n⏰Wait 1-2 Minutes We Will Check And Pay You🎧*"
)
Api.sendMessage({
  chat_id: channel,
  text:
    "<b>🔋 New Withdraw Requested 🏦\n\n▪️ Status : Success\n▪️ User :</b> <a href='tg://user?id=" +
    user.telegramid +
    "'>" +
    user.first_name +
    "</a><b>\n▪️ User ID : " +
    user.telegramid +
    "\n▪️ Amount : " +
    am +
    " ₹\n▪️ User Referrals : " +
    RefLib.getRefCount() +
    "\n\n💳 Address :\n " +
    upi +
    "\n\n👮🏻‍♂️ Bot : @" +
    bot.name +
    "</b>",
  parse_mode: "html",
  disable_web_page_preview: true
})

