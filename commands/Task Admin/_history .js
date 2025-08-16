/*CMD
  command: /history 
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Task Admin
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var mm = Bot.getProperty("admin_chat")
Api.editMessageText({
  message_id:options.result.message_id,
  text: "🆔* Send User Telegram ID*",
  parse_mode: "markdown",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: "◀ Back", callback_data: "/user_setting" }]]
  }
})
Bot.runCommand("/history2") 
