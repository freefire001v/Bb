/*CMD
  command: /addwith1
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Withdraw 

  <<ANSWER

  ANSWER
  keyboard: 
  aliases: 
  group: 
CMD*/

Api.deleteMessage({ message_id: request.message_id })
var us = Bot.getProperty("Chat" + message)
var cur = Bot.getProperty("cur")
if (!us) {
  var tt = "❌ <b>User Not Found In Database.</>"
} else {
  var bala = Libs.ResourcesLib.anotherUserRes("userwith", message)
  User.setProperty("add_bala", message)

  var tt =
    "<b>✅ User Successful Found In Database.\n\n👤 Name:</> " +
    us.user.first_name +
    "\n\n💰 <b>Balance:</> " +
    bala.value().toFixed(3) +
    " <b>" +
    cur +
    "\n\n🎁 Enter How Much You Want Add / Cut Balance.</>"
}
Api.editMessageText({
  message_id: User.getProperty("private"),
  text: tt,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/user_setting" }]]
  }
})
Bot.runCommand("/addwith2")
