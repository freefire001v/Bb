/*CMD
  command: /reject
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

if (request.data) {
  var message_id = request.message.message_id
  var chat_id = request.message.chat.id

  Api.deleteMessage({
    chat_id: chat_id,
    message_id: message_id
  })
  Api.deleteMessage({
    chat_id: chat_id,
    message_id: message_id - 1
  })
}
var adm = Bot.getProperty("adminID")
if (adm != chat.chatid) {
  Bot.sendMessage("Not Admin")
  return
}
var to = Bot.getProperty(params)
if (!to) {
  Bot.sendMessage("Invalid Approval Id")
  return
}
var file = to.split("#$#")

var name = file[3]
var admin = file[8]

if (!params) {
  Bot.sendMessage("Failed to Get Attributes for Rejecting Script")
  return
}

Bot.sendMessageToChatWithId(
  admin,
  "ℹ️* Your Script* " +
    name +
    " *is Rejected by the Admin!\n\n*_📖 May be because of one of these reasons -\n1. Your Script is Free, Copyrighted or Already Available in Store!\n2. Your Demo Script is not useful for adding in shop.\n3. Your Script is not working or having errors. \n\n_*📲 You would try later by improving your Script!*"
)
Bot.sendMessage("😭 " + name + " has been Rejected and Seller was Notified! ")

