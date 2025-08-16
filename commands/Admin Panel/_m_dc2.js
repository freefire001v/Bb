/*CMD
  command: /m_dc2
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

var adm = Bot.getProperty("adminID")
if (adm == user.telegramid) {
  var rr = generateCaptchaText(15)
  var key = Bot.getProperty("Chan")
  var cur = Bot.getProperty("cur")
  var mm = User.getProperty("private")
  Api.deleteMessage({ message_id: request.message_id })
  Bot.setProperty("Dis" + rr, message)
  Api.editMessageText({
    message_id: mm,
    text: "<b>✅ Discount Code Has Been Sent In " + key + ". </>",
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: "⬅️ Back", callback_data: "/user_setting" }]]
    }
  })
  Api.sendMessage({
    chat_id: key,
    text: `❤️‍🔥<b> New Discount Code Created ❤️‍🔥

💻 Code:~</> <code>${rr}</>

<b>💰 Amount:</> ${message} <b>${cur}

⏳ Code Valid: 30 Minutes

🎉 Fast Apply Discount Code

➡️ Apply Here: @${bot.name}</>`,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [{ text: "⛈ Apply Now", url: "https://t.me/" + bot.name + "" }]
      ]
    }
  })
  Bot.run({
    command: "/blocked",
    run_after: 60 * 30,
    options: { code: rr }
  })
  return
}

