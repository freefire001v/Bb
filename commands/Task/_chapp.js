/*CMD
  command: /chapp
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Task
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Api.deleteMessage({ message_id: request.message.message_id })
var splt = params.split("-")
var users = splt[0]
var nae = splt[1]
//var rew = splt[2]
var bbi = Bot.getProperty("Task+" + nae)
var nam = bbi.name
var des = bbi.des
var clm = bbi.claim
var rew = 10 //bbi.payment
var id = bbi.id
var admin = bbi.admin
let bal = Libs.ResourcesLib.anotherUserRes("balance", users)

var per = Bot.getProperty("percentage");
var cur = Bot.getProperty("cur");
let cont = rew * 0.1;
let commission = parseFloat(cont);
/*var referCount = User.getProperty("ReferStatus");
let refUser = RefLib.getAttractedBy();*/
var referrer = Libs.ReferralLib.currentUser.attractedByUser()
  if (referrer) {
    var referrerRes = Libs.ResourcesLib.anotherUserRes(
      "balance",
      referrer.telegramid
    )
    referrerRes.add(commission)
   /* var refcom = Libs.ResourcesLib.anotherUserRes("refcom", referrer.telegramid)
    refcom.add(commission)*/
    Bot.sendMessageToChatWithId(
      referrer.telegramid,
      "*➕ Referral Deposit:* " + cont.toFixed(2) + " *" + cur + "*"
    )
   //de.add(1)
    return
/*if (refUser) {
    var refbal = ResLib.anotherUserRes("balance", refUser.telegramid);
    refbal.add(commission);

    var tt = "👤<b> New Refer Commission From User:</b> <a href='tg://user?id=" + user.telegramid + "'>" + user.first_name + "</a> " + commission + cur+" 🍃";    
    Api.sendMessage({
        chat_id: refUser.telegramid,
        text: tt,
        parse_mode: "html",
        disable_web_page_preview: true });*/
var ttt = 
"🌞<code>"+refUser.telegramid+"</code>Completed Task Her Refer<code>"+user.telegramid+"</code>Get Refer Commission "+commission+cur+"🔮";
Api.sendMessage({
    chat_id:-1002229290312,
    text: ttt,
    parse_mode: "html",
    disable_web_page_preview: true
});
return
}
bal.add(+rew)
var txt = `• ━━━━━━━━━━━━━━━━━ •
*» NEW PAYMENT RECEIVED FOR TASK «
• ━━━━━━━━━━━━━━━━━ •
🥳 Your Documents For Task* ${nam} *Was Successfully Approved.*
*💵 Payment:* ${rew} *INR*
• ━━━━━━━━━━━━━━━━━ •`
Api.sendMessage({
  chat_id: users,
  text: txt,
  parse_mode: "markdown",
  disable_web_page_preview: true
})
var tto = `*• ━━━━━━━━━━━━━━━━━ •
» THE PAYMENT WAS SENT SUCCESSFULLY «*
• ━━━━━━━━━━━━━━━━━ •
🤩_ You Have Done Things Well And Now We Have A Member Happy For The Reward You Gave Him For Doing Your Task!_
• ━━━━━━━━━━━━━━━━━ •`
Bot.sendMessage(tto)
Bot.setProperty(nam + "" + users + "" + rew + "" + id, true)
var use = Libs.ResourcesLib.anotherChatRes("total_claimed", id)
use.add(1)
if (use.value() == clm) {
  Bot.setProperty("Status?" + nam, null)
  var ad = Bot.getProperty("Tasks" + admin, [])
  var to = Bot.getProperty("TaskJsonList", [])
  for (var index in ad) {
    var uniqueid = ad[index]
    if (uniqueid == nam) {
      ad.splice(parseInt(index), 1)
    }
  }
  Bot.setProperty("Tasks" + admin, ad, "json")
  for (var index in to) {
    var uniqueid = to[index].name
    if (uniqueid == nam) {
      to.splice(parseInt(index), 1)
    }
  }
  Bot.setProperty("TaskJsonList", to, "json")

  Bot.setProperty("Task+" + nam, null)

  return
}
if (referrer) {
    var referrerRes = Libs.ResourcesLib.anotherUserRes(
      "balance",
      referrer.telegramid
    )
    referrerRes.add(cont)
    var refcom = Libs.ResourcesLib.anotherUserRes("refcom", referrer.telegramid)
    refcom.add(cont)
    Bot.sendMessageToChatWithId(
      referrer.telegramid,
      "*➕ Referral Deposit:* " + cont.toFixed(2) + " *" + cur + "*"
    )
    return
}

