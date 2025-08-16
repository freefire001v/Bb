/*CMD
  command: /m_dc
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

Api.editMessageText({
  message_id: User.getProperty("private"),
  text: "<b>Send Me Amount How Much You Want Make Discount Code. </>",
  parse_mode: "html"
})
Bot.runCommand("/m_dc2")

