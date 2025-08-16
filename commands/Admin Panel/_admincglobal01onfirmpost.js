/*CMD
  command: /admincglobal01onfirmpost
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let ad = Bot.getProperty("adminID")
let id = User.getProperty("private")
if (chat.chatid == ad) {
  if (params) {
    if (params == "con") {
      Bot.runAll({
        command: "/gloconfirm",
        for_chats: "private-chats"
      })
      Bot.editMessage(
        "✅ *You global post has been successfully sent to your all users*",
        id
      )

      var b = [[{ title: "⬅️ Back To Settings", command: "/mass_setting" }]]
      Bot.editInlineKeyboard(b, id)
    } else {
      Bot.editMessage("❌ *Your global post has been cancelled*", id)

      var bu = [[{ title: "⬅️ Back To Settings", command: "/mass_setting" }]]
      Bot.editInlineKeyboard(bu, id)
    }
  }
} else {
  Bot.runCommand("/start")
}

