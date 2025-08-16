/*CMD
  command: /sup_his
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
var his = User.getProperty("Supporthis")
if (!his || his == undefined) {
  var hi = "💛 <b>Your Support History Is Blank.</>"
  var inl = [[{ text: " ⬅️ Return", callback_data: "/support" }]]
} else {
  var hi = "📕 <b>Here Have Your All Support ID History.</>\n" + his
  var inl = [
    [
      { text: "🗑 Delete History", callback_data: "/del_his" },
      { text: " ⬅️ Return", callback_data: "/support" }
    ]
  ]
}
Api.editMessageText({
  message_id: mm,
  text: hi,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: inl
  }
})

