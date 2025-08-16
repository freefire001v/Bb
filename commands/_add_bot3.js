/*CMD
  command: /add_bot3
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

BBAdmin.cloneBot({
  bot_id: 864136,
  token: token,
  run_now: true,
  bot_properties: [
    { name: "admin_chat", value: user.telegramid, type: "string" }
  ]
})

