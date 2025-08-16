/*CMD
  command: /group_post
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
  [{ text: "😀 Post 1", callback_data: "/gppost" }],
  [
    { text: "🤗 Post 2", callback_data: "/gppost2" }],
  [
    { text: "🥰 Support Post", callback_data: "/gppost3" }
  ],
  [{ text: "💚 Ad Manage 4", callback_data: "/admg" }],
  [{ text: "🩷 Ad Manage 5", callback_data: "/ad5g" }],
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

