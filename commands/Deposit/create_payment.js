/*CMD
  command: create_payment
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var mm = User.getProperty("dep")
var am = User.getProperty("deposit_am")
var cur = User.getProperty("deposit_cur")
if (!options) {
  return
}
var up =
  "📢 <b>Your Pay Link Is Ready Now. </>\n\n<i>For Deposit Click On Pay Button.</>\n\n<b>🪱 Your Deposit ID:</> <code>" +
  options.trackId +
  "</>"

Api.editMessageCaption({
  message_id: mm,
  caption: up,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [
      [
        {
          text: "💵 Pay (" + am + " " + cur + ") ",
          web_app: { url: options.payLink }
        }
      ],
      [{ text: "⬅️ Return", callback_data: "/deposit" }]
    ]
  }
})

