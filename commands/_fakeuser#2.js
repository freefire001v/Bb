/*CMD
  command: /fakeuser#2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var adm = Bot.getProperty("admin_chat")
var mm = User.getProperty("private")
Api.deleteMessage({ message_id: request.message_id })
if (adm == user.telegramid) {
  Api.deleteMessage({ message_id: request.message_id })
  var stat = Libs.ResourcesLib.anotherChatRes("status", "global")
  stat.add(+message)
  Api.editMessageText({
    message_id: mm,
    text: "<b>✅ Successfully Fake Statistics Added </>",
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/addfakeall" }]]
    }
  })
  return
}

