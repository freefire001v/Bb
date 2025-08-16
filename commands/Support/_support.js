/*CMD
  command: /support
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Support

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 🛠 support, 🐝 support
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var pi =
  "📞 <b>Choose Option From Below Button.</>\n\n➡️ <i>When Our Admins Come Online Then He'll Reply You Please Wait...</>"

var inlkey = [
  [{ text: "🎫 Create New Ticket", callback_data: "/need_sup" }],
  [{ text: "📓 My Ticket History", callback_data: "/sup_his" }],
  [{ text: "🔍 Check Ticket ID", callback_data: "/check_id" }]
]
var mm = User.getProperty("sup")
if (request.message_id || params == "again") {
  Api.deleteMessage({ message_id: mm })
  Api.deleteMessage({ message_id: request.message_id })
  Api.sendMessage({
    text: pi,
    parse_mode: "html",
    on_result: "/support_msg",
    reply_markup: {
      inline_keyboard: inlkey
    }
  })
} else {
  Api.editMessageText({
    message_id: mm,
    text: pi,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: inlkey }
  })
}

