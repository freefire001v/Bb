/*CMD
  command: /add_script_3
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
User.setProperty("file_name", message)
Api.editMessageText({
  message_id: mm,
  text:
    "<b>💵 Enter The Price Of File.</>\n<i>➡️ Click On /free If You Want Sell Your Script Free.</>",
  parse_mode: "html",
  disable_web_page_preview: true
})
Bot.runCommand("/add_script_4")

