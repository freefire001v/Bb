/*CMD
  command: /add_script_5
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
User.setProperty("file_des", message)
Api.editMessageText({
  message_id: mm,
  text: "<b>🔭 Send Script's Photo for Adding.\n\n 🎈 Note : If you don't have any photo then send /null</>",
  parse_mode: "html",
  disable_web_page_preview: true
})
Bot.runCommand("/add_script_6")
