/*CMD
  command: /add_script_2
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
if (!request.document) {
  Api.editMessageText({
    message_id: mm,
    text:
      "❌ <b>We Only Support Files For Now</>\n➡️ <i>Send Again Your File For Add.</>",
    parse_mode: "html",
    disable_web_page_preview: true
  })
  Bot.runCommand("/add_script_2")
  return
}

User.setProperty("file_id", request.document.file_id)
User.setProperty("file_size", request.document.file_size)
User.setProperty("file_extension", request.document.mime_type)
Api.editMessageText({
  message_id: mm,
  text:
    "<b>🏷️ Enter Name Of File.</>\n<i>➡️ Send Your File Name Without Any Symbol.</>",
  parse_mode: "html",
  disable_web_page_preview: true
})
Bot.runCommand("/add_script_3")

