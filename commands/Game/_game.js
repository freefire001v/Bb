/*CMD
  command: /game
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Game

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 🎲 game
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var mes_id = User.getProperty("game")
var tt = `<b>🕹 Choose Game From Below Button For Play. </>`
var buton = [
  [{ text: "🐟 Fish Game", callback_data: "/fish 1-🐟" }],
  [{ text: "⚾️ Football Game", callback_data: "/football 1-⚾️" }]
]
if (request.message_id) {
  Api.deleteMessage({ message_id: request.message_id })
  Api.deleteMessage({ message_id: mes_id })
  Api.sendMessage({
    text: tt,
    parse_mode: "html",
    on_result: "/game_msg",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: buton }
  })
} else {
  Api.editMessageText({
    message_id: mes_id,
    text: tt,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: buton }
  })
}
