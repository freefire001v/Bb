/*CMD
  command: /m_card_2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Admin Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var admin = Bot.getProperty("adminID")
let cur = Bot.getProperty("cur")
Api.deleteMessage({ message_id: request.message_id })
var mm = User.getProperty("private")
if (user.telegramid == admin) {
  if (data.message < 1) {
    Api.editMessageText({
      message_id: mm,
      text: "<b>MINIMUM GIFT CARD AMOUNT IS 1 " + cur + "</>",
      parse_mode: "html",
      disable_web_page_preview: true,
      reply_markup: {
        inline_keyboard: [[{ text: "⬅️ Back", callback_data: "/user_setting" }]]
      }
    })
  } else {
    var value = message
    function isNumeric(n) {
      return !isNaN(parseFloat(n)) && isFinite(n)
    }
    if (!isNumeric(value)) {
      Api.editMessageText({
        message_id: mm,
        text: "<b>📛 Invaild value. Enter only numeric value. Try again.</>",
        parse_mode: "html",
        disable_web_page_preview: true,
        reply_markup: {
          inline_keyboard: [
            [{ text: "⬅️ Back", callback_data: "/user_setting" }]
          ]
        }
      })
    } else {
      let gift = User.getProperty("gift")
      User.setProperty("gift", data.message, "string")
      Api.editMessageText({
        message_id: mm,
        text:
          "<b>Send Code which you want be Redeemable by Users.\n\nIf you want it to Generate myself, hit /gen. </>",
        parse_mode: "html",
        disable_web_page_preview: true,
        reply_markup: {
          inline_keyboard: [
            [{ text: "⬅️ Back", callback_data: "/user_setting" }]
          ]
        }
      })
      Bot.runCommand("GIFT#2004")
    }
  }
} else {
  Bot.sendMessage("Oh. Error happened 😢.\n Bug report was sent")
}

