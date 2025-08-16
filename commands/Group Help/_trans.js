/*CMD
  command: /trans
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Group Help

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!request.reply_to_message) {
  Bot.sendMessage("*⚠️ Incorrect Format use*\n`reply to user`")
  return
}
var text = request.reply_to_message.text
if (text!=""){
Bot.sendInlineKeyboard([[ {title: "Hindi 🇮🇳", command: "/tr hi" }, {title: "Nepali 🇳🇵", command: "/tr ne"} ],[ {title: "Tamil 🥰", command: "/tr ta" }, {title: " Malayalam 🥀", command: "/tr ma"} ],[ {title: "English 🇺🇸", command: "/tr en" }, {title: "French 🇫🇷", command: "/tr fr"} ]], text)
}
