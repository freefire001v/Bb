/*CMD
  command: MK
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *Send user to send mas* ✔️

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if(user.telegramid == "1789993737"){
Bot.run({ 
command: "/PM",
options: { tgid : message }
})
}
