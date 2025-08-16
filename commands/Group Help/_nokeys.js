/*CMD
  command: /nokeys
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Group Help

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Api.sendMessage({
  text: "⌨️ Keyboard Removed",
  reply_markup: JSON.stringify({
    hide_keyboard: true
  })
})

