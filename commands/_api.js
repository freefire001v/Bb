/*CMD
  command: /api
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

var stat = ResLib.anotherChatRes("totalclick", "api#1")
var chnl = "@purchasealert" //edit it with your channel's username
if (!content) {
  var ur = "https://api.publicapis.org/random"
  stat.add(1)
  HTTP.get({
    url: ur,
    success: "/api"
  })
  return
}
var result = JSON.parse(content)
var api = result.entries[0].API
var de = result.entries[0].Description
var cat = result.entries[0].Category
var link = result.entries[0].Link
var but = [
  [
    { text: "🔄 Refresh", callback_data: "/api" },
    { text: "🔗 API", url: link }
  ]
]
var txt = `<b>🍾 Get Free API's | @Privates_Bots
➖➖➖➖➖➖➖➖➖➖➖➖➖➖

♒️ API: ${api}

🧾 API Info: ${de}

🔗 URL: </b><code>${link}</code>

<b>🪽 Category: ${cat}

🎟 Total Click: ${stat.value()}</b>`
Api.editMessageText({
  chat_id: chnl,
  message_id: 6987,
  text: txt,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: but
  }
})

