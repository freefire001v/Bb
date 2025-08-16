/*CMD
  command: /adsmanager
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Admin Panel
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var adm = Bot.getProperty("admin_chat")
var mm = User.getProperty("private")
var pi = "<b>👤 Welcome To User Setting Option</>"
var inlkey = [
  [{ text: "🤍 Ad Manage 1", callback_data: "/ad1_mg" }],
  [
    { text: "🖤 Ad Manage 2", callback_data: "/ad2_mg" }],
  [
    { text: "💙 Ad Manage 3", callback_data: "/ad3_mg" }
  ],
  [{ text: "💚 Ad Manage 4", callback_data: "/ad4_mg" }],
  [{ text: "🩷 Ad Manage 5", callback_data: "/ad5_mg" }],
  [{ text: "⬅️ Return", callback_data: "/private_panel" }]
]
if (adm == user.telegramid) {
  Api.editMessageText({
    message_id: mm,
    text: pi,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: inlkey }
  })
  return
}

