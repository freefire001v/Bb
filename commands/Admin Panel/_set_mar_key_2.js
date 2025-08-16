/*CMD
  command: /set_mar_key_2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Admin Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Api.deleteMessage({message_id:request.message_id}) 
var adm = Bot.getProperty("admin_chat") 
if (adm == user.telegramid) {
Bot.setProperty("marchant_key",message)
Libs.OxaPayLib.setMerchantKey(message)
var pi = "<b>🪙 Marchant Key Has Been Set.</>"
Api.editMessageText({
    message_id: User.getProperty("private"),
    text: pi,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard:  [[{ text: "⬅️ Return", callback_data: "/main_setting" }]] }
  })
return
}
