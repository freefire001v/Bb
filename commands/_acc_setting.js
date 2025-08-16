/*CMD
  command: /acc_setting
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var profile = User.getProperty("profile")
if (!profile) {
  var ph = "https://telegra.ph/file/48fffc0cc25e2cf093e17.jpg"
} else {
  var ph = profile
}
var cap = "<b>⚙️ Choose An Option.</b>"
var but = [
  [
    { text: "❤‍🔥 Set Profile Pic", callback_data: "/set_profile" },
    { text: "⬅️ Return", callback_data: "/account" }
  ]
]
Api.editMessageMedia({
  message_id: request.message.message_id,
  media: {
    type: "photo",
    media: ph,
    caption: cap,
    parse_mode: "html"
  },
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: but }
})
