/*CMD
  command: /user_setting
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

var adm = Bot.getProperty("admin_chat")
var mm = User.getProperty("private")
var pi = "<b>👤 Welcome To User Setting Option</>"
var inlkey = [
  [{ text: "📏 Add And Cut Balance", callback_data: "/add_bal" }],
[{ text: "📏 Add And Cut Withdraw Balance", callback_data: "/addwith" }],
  [
    { text: "🚯 Ban User", callback_data: "/ban_user" },
    { text: "✅ Unban User", callback_data: "/unban" }
  ],
  [{ text: "🎁 Make Redeem Code 🎁", callback_data: "/m_code" }],
  [{ text: "🍯 Make Discount Code 🍯", callback_data: "/m_dc" }],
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

