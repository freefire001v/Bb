/*CMD
  command: /hide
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

if (user.telegramid == 5612915496) {
  Api.sendMessage({
    text: "⌨️ Keyboard Removed",
    is_reply: true,
    reply_markup: JSON.stringify({
      hide_keyboard: true
    })
  })
  return
}

