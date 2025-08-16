/*CMD
  command: /mass_setting
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let id = User.getProperty("private")
let po = Bot.getProperty("adminID")
if (chat.chatid == po) {
  let f_s = Bot.getProperty("formatting_style")
  if (!f_s) {
    Bot.setProperty("formatting_style", "HTML", "string")
  }
  let f_d = Bot.getProperty("formatting_style", "HTML")
  var b = [
    [{ title: "🔉 Global Message", command: "/globalmsg01" }],
    [{ title: "Formatting Style: [" + f_s + "]", command: "/changef-syle" }],
    [{ title: "📢 Broadcast ", command: "/globroad"}],
    [{  title: "🖼️ Photo Broadcast ", command: "/globroadpic"}],
    [{ title: "⬅️ Back To Sittings ", command: "P" }]
  ]

  var b2 = [
    [{ text: "🔉 Global Message", callback_data: "/globalmsg01" }],
    [{ text: "📢 Broadcast", callback_data: "/globroad" }],
    [{ text: "🖼️ Photo Broadcast ", callback_data: "/globroadpic" }],
    [
      {
        text: "Formatting Style: [" + f_s + "]",
        callback_data: "/changef-syle"
      }
    ],
    
    [{ text: "⬅️ Back To Settings ", callback_data: "P" }]
  ]
  if (params) {
    if (params == "mkb") {
      Bot.editInlineKeyboard(b, id)
      return
    }
  }
  let texty =
    " *Select a message reciver. You can Send Global or private message anytime.* \n- Kindly Select an option."
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: id,
    text: texty,
    parse_mode: "markdown",
    reply_markup: { inline_keyboard: b2 }
  })
} else {
  Bot.runCommand("/start")
}

