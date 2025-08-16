/*CMD
  command: /dep_2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Api.deleteMessage({ message_id: request.message_id })
function isNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n)
}
if (!isNumeric(message)) {
  Api.editMessageCaption({
    message_id: User.getProperty("dep"),
    text: "*❌ Invalid Amount Entered*.",
    parse_mode: "markdown",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/deposit" }]]
    }
  })
  return
}
var cur = User.getProperty("deposit_cur")
User.setProperty("deposit_am", message)
Libs.OxaPayLib.createTransaction({
  fields: { amount: message, currency: cur },
  onCreatePayment: "create_payment"
})

