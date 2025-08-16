/*CMD
  command: /userapproval
  help: 
  need_reply: 
  auto_retry_time: 
  folder: User Approval 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

let stat = Bot.getProperty("" + user.telegramid + "")
  Bot.sendMessage("☑ Your Verification Request Sent To My Admin")
  let inl = [
    [
      {
        text: "✅️ Accept Verification",
        callback_data: "/verify con " + user.telegramid
      },
      {
        text: "❌ Reject Verification",
        callback_data: "/verify1 can " + user.telegramid
      }
    ]
  ]
  Api.sendMessage({
    chat_id:5612915496, // admin tg id here
    text:
      "<b>⛱️ New Verify Request!\n\n🆔 User Telegram Id : </b><code>" +
      user.telegramid +
      "</code>\n\n<b>☣️ User First Name : </b><code>" +
      user.first_name +
      "</code>\n\n<b>♈ User Name : @" +
      user.username +
      "</b>",
    parse_mode: "html",
    reply_markup: { inline_keyboard: inl }
  })


if (stat = "true") {
  Bot.runCommand("") // Change This Command With Your
}
