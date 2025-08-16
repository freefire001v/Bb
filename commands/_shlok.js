/*CMD
  command: /shlok
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var stat = ResLib.anotherChatRes("geeta", "shloka")
var chnl = "@Purchasealert" //edit it with your channel's username
if (!content) {
  stat.add(1) 
  HTTP.get({
    url: "https://shloka.onrender.com/api/v1/bahgavad_gita/random",
    success: "/shlok"
  })

  return
}
var jsonData = JSON.parse(content)
var verseNumber = jsonData["Verse No"]
var shloka = jsonData.Shloka
var translation = jsonData["English Translation"]
var explanation = jsonData.Explanation
var chapter = jsonData.Chapter

var but = [[{ text: "🔄 Refresh", callback_data: "/shlok" }]]
var txt = `<b>🍾 Random shlok from Bahgavad Gita | @Privates_Bots
➖➖➖➖➖➖➖➖➖➖➖➖➖➖

📄 Chapter: ${chapter}

🧿 Verse: ${verseNumber}

🕉 Shloka: <u>${shloka}</u>

♥️ Translation: <u>${translation}</u>

🎟 Total Click: ${stat.value()}</b>`
Api.editMessageText({
  chat_id: chnl,
  message_id: 7019,
  text: txt,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: but
  }
})

