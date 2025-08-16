/*CMD
  command: /member#2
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

let stat = options.result.status
if ((stat == "member") | (stat == "administrator") | (stat == "creator")) {
  let link =
    "<a href='tg://user?id=" +
    user.telegramid +
    " '>" +
    user.first_name+
    "</a>"
  Api.editMessageText({
    chat_id: "@purchasealert",
    message_id: 6405,
    text:
      "<b>🔺 Click Below Button To Check Your Status\n\n💦 Last Checked By :-  " +
      link +
      " (" +
      stat +
      ")\n\n🧑‍💻 Status Checker By @CoderSwastik</b>",
    parse_mode: "html",
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "😇 Click Here I Will Mention Your Name",
            callback_data: "/member"
          }
        ]
      ]
    }
  })
  return
}
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "Must Join Channel 🚫",
  show_alert: true
})

