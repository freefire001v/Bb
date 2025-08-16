/*CMD
  command: /main_setting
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
var pi = "⚙ <b>Welcome To Main Setting Of This Bot.</>"
var inlkey = [
  [{ text: "🪙 Set Marchant Key", callback_data: "/set_mar_key" }],
  [
    { text: "🔑 Set BB Api", callback_data: "/bb_api" },
    { text: "🔓 Set Currency", callback_data: "/set_currency" }
  ],
  [
    { text: "🥷 Set Channel", callback_data: "/set_channel" },
    { text: "🎁 Set Bonus", callback_data: "/set_bonus" }
  ],
  [
    { text: "🧞 Reffer Bonus", callback_data: "/ref_bonus" },
    { text: "✨ Set Offer", callback_data: "/set_offer" }
  ],
  [{ text: "♈ Add Fake Statistics", callback_data: "/addfakeall" }],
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

