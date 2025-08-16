/*CMD
  command: 🎗️Page2
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Auto Script
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
Bot.sendKeyboard(
  "🗄️ Storage, 🎃 Extra\n🖼 Others,\n⬅️ Back",
  "*Welcome To Next Page ❤️*"
)

