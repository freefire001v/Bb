/*CMD
  command: Next 🔜
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Auto Script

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
Bot.sendKeyboard(
  "🌸 Crypto, 🔰 Sketchware, 🥋 Copy\n🛢 Extinctions, 🌿 Template, 📛 Hacking\n🥁 Bypass, ♻️ Mods, 💹 Invest\n👥 Social, ➕ More, 🎃 Extra\n🖼 Others,🔌 Plugin,📗 BJS\n⬅️ Back",
  "*Welcome To Next Page ❤️*"
)

