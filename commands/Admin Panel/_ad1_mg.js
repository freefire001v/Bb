/*CMD
  command: /ad1_mg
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
var pi = "<b>👤 Welcome To Ad Management 1 \n\nThis Ads Promote Social Media Booster.</>"
var inlkey = [
  [{ text: "✅ ON", callback_data: "/newads" }],
  [
    { text: "❌ OFF", callback_data: "/offads" }],
  [{ text: "⬅️ Return", callback_data: "/adsmanager" }]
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

