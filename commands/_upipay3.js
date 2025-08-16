/*CMD
  command: /upipay3
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *✨ Send Order (UTR) Id*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var pics = User.getProperty("payment")
var admin_chat = Bot.getProperty("adminID")
Bot.setProperty("order id", data.message, "string")

Api.sendPhoto({
  chat_id: admin_chat,
  photo: pics, // it is a picture!
  caption:
    "*🏦 New Payment Add Request*\n\n👤*User* : " +
    user.first_name +
    "\n🆔*User Id* : `" +
    user.telegramid +
    "`\n\n✨* Order Id :* `" +
    message +
    "`\n\n💸 *Amount :* `" +
    User.getProperty("amount") +
    "`",
  parse_mode: "Markdown",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [
      [
        { text: "✅ Accept", callback_data: "/add_bal1 " + user.telegramid },
        {
          text: " ❌️ Reject ",
          callback_data: "/payrej " + user.telegramid + ""
        }
      ]
    ]
  }
})

Bot.sendMessage("*🏦 Payment Request Send !*\n_❤️ Now Wait For Admin Response_")

