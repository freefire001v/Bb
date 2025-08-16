/*CMD
  command: /need_sup
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Support

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var mm = User.getProperty("sup")
var pi = "*📞 Tell Me Now What You Need Help*"
var inlkey = [[{ text: "⬅️ Return", callback_data: "/support" }]]
Api.editMessageText({
  message_id: mm,
  text: pi,
  parse_mode: "markdown",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: inlkey }
})
Bot.runCommand('/need_sup_2') 
