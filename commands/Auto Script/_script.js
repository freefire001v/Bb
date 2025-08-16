/*CMD
  command: /script
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Auto Script

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: ⬅️ back, 📂 buy codes
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var broadcast = Bot.getProperty("Broadcast") ? Bot.getProperty("Broadcast") : []

if (!broadcast.includes(user.telegramid)) {
  broadcast.push(user.telegramid)
  Bot.setProperty("Broadcast", broadcast, "json")
}
Bot.sendKeyboard(
  "🔒 Premium,📢 Socialmedia ,🎮 Games,\n🎞️ Video,🎬 OTT,🎶 Music,\n 🔥 EditingApps,🎗️Page2\n🔙 Back",
  "*😍 Welcome,* _ Get Your Premium Apps  Here_"
)

