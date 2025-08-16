/*CMD
  command: /fixed
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Fixed
  answer: 🪬 *How Much You Want Fixed GEMS 💎*

  <<KEYBOARD

  KEYBOARD
  aliases: ⚒ fixed
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var bal = Libs.ResourcesLib.userRes("balance")
var cur = Bot.getProperty("cur")
function isNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n)
}

if (!isNumeric(message)) {
  Bot.sendMessage("*❌ Send a valid number*")

  return
}
if (message < 20) {
  Bot.sendMessage("❌* Minimum Fixed Amount Is 20 " + cur + "*", {
    is_reply: true
  })
  return
}
if (bal.value() < message) {
  Bot.sendMessage(
    "⚠️* Insufficient Balance!*_ Need atleast " +
      message +
      " " +
      cur +
      "_\n\n💵* Your Balance:*_ " +
      bal.value() +
      " " +
      cur +
      "\n\n✅ Deposit Now To Stake It._",
    { is_reply: true }
  )
  return
}
var cur = Bot.getProperty("cur")
var key = Bot.getProperty("Chan")
Bot.run({
  command: "/fixed_com",
  run_after: 60 * 1 * 24 * 60 * 5,
  options: { amount: message, name: user.first_name, id: chat.chatid }
})
var ttt = `🥳 *Congratulations*,Your Amount Has Been Fixed Today.

💰 *Amount:* ${message} *${cur}*

⏳ *Validity:* 5 *Days*`
Bot.sendMessage(ttt, { is_reply: true })
var tt = `<b>⚒ New Amount Fixed ⚒
━━━━━━━━━━━━━━━━━━
👷 Name:</> ${user.first_name}
💛<b> Amount:</> ${message} <b>${cur}
⏳ Validity:</> 5 <b>Days
━━━━━━━━━━━━━━━━━━
➡️ Fixed Here @${bot.name}</>`

Api.sendMessage({ chat_id: key, text: tt, parse_mode: "html" })
bal.add(-message)

