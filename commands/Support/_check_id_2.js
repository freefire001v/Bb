/*CMD
  command: /check_id_2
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
var sup = Bot.getProperty("Support-+" + message)
var mm = User.getProperty("sup")
Api.deleteMessage({ message_id: request.message_id })
if (!sup) {
  var txt = "<b>⛔ Invalid Support Id.</>"
} else {
  var us = sup.ticket_user
  var id = sup.ticket_id
  var mess = sup.ticket_message
  var reply = sup.ticket_reply
  var date = sup.ticket_date
  var user_id = sup.user_id

  if (!reply || reply == null) {
    var rep = "<i>♈ Admin Not Replied.</>"
  } else {
    var rep = reply
  }
  var txt = `📬 <b>Your Message ID Details Found.
  
🕵‍♂ User:</> ${us}

<b>🆔 User ID:</> <code>${user_id}</>

🎫 <b>Ticket ID:</> <code>${id}</>

📨 <b>Ticket Message:</> ${mess}

👨‍💻 <b>Admin Reply:</> ${rep}

🌹 <b>Ticket Date:</> <code>${date}</>`
}
Api.editMessageText({
  message_id: mm,
  text: txt,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: " ⬅️ Return", callback_data: "/support" }]]
  }
})

