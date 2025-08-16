/*CMD
  command: /sendphone
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Get Contact 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Api.deleteMessage({ chat_id: chat.chatid, message_id: request.message_id })
Api.deleteMessage({ chat_id: chat.chatid, message_id: request.message_id - 1 })
Api.sendChatAction({
  chat_id: chat.chatid,
  action: "typing"
})
let free = new Date().toLocaleString("en-US", {
  timeZone: "Asia/kolkata"
})
var PhoneV = User.getProperty("PhoneV")
var contact = request.contact.phone_number
var forward = request.forward_from
var dt = Libs.DateTimeFormat.format(free, "dd/mm/yyyy")
var tm = Libs.DateTimeFormat.format(free, "h:MM:ss T")
//var hh = "[@" + user.username + "]"
//var hh = ""
if (forward) {
  Bot.sendMessage(
    "*Hey 👋  Don't Be Genius*\n\n*🪪 Share Your Contact To Use Our Bot*"
  )
Bot.runCommand("/sendphone")
  return
}
if (request.contact.vcard) {
  Bot.sendMessage("*⚠️Seems Like This Is Not Your Contact*")
Bot.runCommand("/sendphone")
  return
}
if (request.contact) {
  if (request.contact.phone_number[0] == "1") {
    Bot.sendMessage("Some Issue In Verify Your Contact Contact Admin @From_TN")
  } else {
    User.setProperty("PhoneV", 1, "integer")
    Api.sendMessage({
      chat_id: 5612915496, //admin telegram id here
      text:
        "➕ <b>New Contact Notification</b> ➕\n\n👤<b>User:</b> <a href='tg://user?id=" +
        user.telegramid +
        "'>" +
        user.first_name +
        "</a> " +
        "\n\n🆔<b> User ID :</b> <code>" +
        user.telegramid +
        "</code>" +
        "\n\n🪪 <b>Contact :</b>" +
        contact +
        "\n\n📅<b>Date :</b>" +
        dt +
        "\n\n⏰<b>Time :</b>" +
        tm,
      parse_mode: "html",
      disable_web_page_preview: true
    })
    Api.sendMessage({
      chat_id: -1002011111264, //admin telegram id here
      text:
        "➕ <b>New Contact Notification</b> ➕\n\n👤<b>User:</b> <a href='tg://user?id=" +
        user.telegramid +
        "'>" +
        user.first_name +
        "</a> " +
        "\n\n🆔<b> User ID :</b> <code>" +
        user.telegramid +
        "</code>" +
        "\n\n🪪 <b>Contact :</b>" +
        contact +
        "\n\n📅<b>Date :</b>" +
        dt +
        "\n\n⏰<b>Time :</b>" +
        tm,
      parse_mode: "html",
      disable_web_page_preview: true
    })
    Bot.runCommand("M")
  }
}

