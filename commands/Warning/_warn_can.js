/*CMD
  command: /warn_can
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Warning

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!options) {
  return
}
var rr = options.id
var us = Bot.getProperty("ban_ho" + rr)
Bot.setProperty("Ban" + us, false)
var tt = `🌹 <b>Your 20 Days Is Complete. Now You Are Unban.</>`
Api.sendMessage({ chat_id: us, text: tt, parse_mode: "html" })

