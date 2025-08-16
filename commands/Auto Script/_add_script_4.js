/*CMD
  command: /add_script_4
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Auto Script

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Api.deleteMessage({ message_id: request.message_id })
var mm = User.getProperty("mm")
if (message == "/free") {
  User.setProperty("file_mrp", "0")
  Api.editMessageText({
    message_id: mm,
    text: "<b>💛 Enter the description of the Script</>",
    parse_mode: "html",
    disable_web_page_preview: true
  })
  Bot.runCommand("/add_script_5")

  return
}
function isNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n)
}

if (!isNumeric(message)) {
  Api.editMessageText({
    message_id: mm,
    text:
      "<b>❌ Send a valid number</>\n➡️ <i>Send Again Valid Number Price Of Script.</>",
    parse_mode: "html",
    disable_web_page_preview: true
  })
  Bot.runCommand("/add_script_4")
  return
}

User.setProperty("file_mrp", message)
Api.editMessageText({
  message_id: mm,
  text: "<b>💛 Enter the description of the Script</>",
  parse_mode: "html",
  disable_web_page_preview: true
})
Bot.runCommand("/add_script_5")

