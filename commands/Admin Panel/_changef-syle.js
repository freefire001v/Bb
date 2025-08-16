/*CMD
  command: /changef-syle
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

let ad = Bot.getProperty("adminID")
let id = User.getProperty("private")
if (chat.chatid == ad) {
  let f = Bot.getProperty("formatting_style", "Markdown")
  if (f == "Markdown") {
    Bot.setProperty("formatting_style", "HTML", "string")
  } else {
    Bot.setProperty("formatting_style", "Markdown", "string")
  }
} else {
  return
}
Bot.runCommand("/mass_setting mkb")

