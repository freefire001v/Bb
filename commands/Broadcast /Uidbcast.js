/*CMD
  command: Uidbcast
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Broadcast 
  answer: Enter the telegram ID of the user.
  keyboard: 
  aliases: 
  group: 
CMD*/

if(user.telegramid =="5612915496"){
Bot.run({ 
command: "/PM",
options: { tgid : message }
})
}
