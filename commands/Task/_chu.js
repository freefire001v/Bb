/*CMD
  command: /chu
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Task
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var am=100000000000000000000000
var referrer = Libs.ReferralLib.currentUser.attractedByUser()
  var bonus = am* 0.4
  if (referrer) {
    var referrerRes = Libs.ResourcesLib.anotherUserRes(
      "balance",
      referrer.telegramid
    )
    referrerRes.add(bonus)
    var refcom = Libs.ResourcesLib.anotherUserRes("refcom", referrer.telegramid)
    refcom.add(bonus)
    Bot.sendMessageToChatWithId(
      referrer.telegramid,
      "*➕ Referral Deposit:* " + bonus.toFixed(2) + " *" + bonus + "*"
    )

    //de.add(1)
    return}
