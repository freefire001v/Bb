/*CMD
  command: /del_his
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
var res = Libs.ResourcesLib.userRes(" Support_Res")
var re = res.value()
if (!his || his == undefined) {
  var hi = "💛 <b>Your Support History Is Blank.</>"
} else {
  var hi = "📕 <b>Your Support History Has Been Deleted.</>"
  User.setProperty("Supporthis", undefined)
  res.add(-re)
}
Api.editMessageText({
  message_id: mm,
  text: hi,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: " ⬅️ Return", callback_data: "/support" }]]
  }
})

