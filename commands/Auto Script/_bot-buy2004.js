/*CMD
  command: /bot-buy2004
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Auto Script

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var mm = User.getProperty("buying")
User.setProperty("file&id", params)
Api.deleteMessage({ message_id: mm })
var inl = [[{ title: "🪻 Continue", command: "/handel_next " + params }]]
Bot.sendInlineKeyboard(
  inl,
  "🌞 *Apply Your Discount Code*\n\n➡️ If You Have No Any Valid Discount Code So Click On *'Continue'*",
  { on_result: "buying" }
)
Bot.runCommand("/buy-file")

