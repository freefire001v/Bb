/*CMD
  command: /need_sup_2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Support

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
Api.deleteMessage({ message_id: request.message_id })
var admin_chat = Bot.getProperty("admin_chat")
var mm = User.getProperty("sup")
var rr = generateCaptchaText(10) + "" + user.id
let free = new Date().toLocaleString("en-US", {
  timeZone: "Asia/kolkata"
})
var dt = Libs.DateTimeFormat.format(free, "dd/mm/yyyy")
var his = User.getProperty("Supporthis")
var res = Libs.ResourcesLib.userRes(" Support_Res")

if (!admin_chat) {
  var txt = "Sorry. Bot have not admin now"
  Api.editMessageText({
    message_id: mm,
    text: txt,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: " ⬅️ Return", callback_data: "/support" }]]
    }
  })
  return
}

var user_link = Libs.commonLib.getLinkFor(user)

var txt =
  "*📣 New Support Message Came From User* " + user_link + "\n\n" + message + ""
Bot.sendInlineKeyboardToChatWithId(
  admin_chat,
  [
    {
      title: "↩️ Reply to " + user.first_name + "",
      command: "/reply " + rr
    }
  ],
  txt
)
var usernamei =
  "<a href='tg://user?id=" + user.telegramid + " '>" + user.first_name + "</a>"
var st = {
  ticket_user: usernamei,
  ticket_id: rr,
  ticket_message: message,
  ticket_reply: null,
  user_id: user.telegramid,
  ticket_date: dt
}
Bot.setProperty("Support-+" + rr, st)

if (!his) {
  res.add(1)
  var nh = "\n<b>" + res.value() + " ->></> <code>" + rr + " </>"
  User.setProperty("Supporthis", nh, "string")
} else {
  res.add(1)
  var nwh = "\n<b>" + res.value() + " ->></> <code>" + rr + " </>"
  var toal = his + nwh
  User.setProperty("Supporthis", toal, "string")
}

var txt =
  "*➡️ Message was sended successfully you will get your reply shortly.\n\n✴️ Ticket ID:* `" +
  rr +
  "`"

Api.editMessageText({
  message_id: mm,
  text: txt,
  parse_mode: "markdown",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: " ⬅️ Return", callback_data: "/support" }]]
  }
})

