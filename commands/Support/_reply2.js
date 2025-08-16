/*CMD
  command: /reply2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Support
  answer: *Enter a Reply Message to Send to User*
  keyboard: 
  aliases: 
  group: 
CMD*/

var admin = Bot.getProperty("admin_chat")
var pl = User.getProperty("S_P")
var sup = Bot.getProperty("Support-+" + pl)
var us = sup.ticket_user
var id = sup.ticket_id
var mess = sup.ticket_message
var reply = sup.ticket_reply
var date = sup.ticket_date
var user_id = sup.user_id
if (user.telegramid == admin) {
  var id = User.getProperty("reply?id")
  var st = {
    ticket_user: us,
    ticket_id: pl, 
    ticket_message: mess,
    ticket_reply: message,
    user_id: user_id,
    ticket_date: date
  }
  Bot.setProperty("Support-+" + pl, st)

  Bot.sendInlineKeyboardToChatWithId(
    id,
    [{ title: "↩️ Reply to Administrator", command: "/support again" }],
    "*🔍 Message From Administrator:*\n\n" + message + ""
  )
  Bot.sendMessage("*♨️ Message Sent To User!*")
} else {
  return
}

