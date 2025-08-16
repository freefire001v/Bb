/*CMD
  command: /lockgp
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Group Help
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Api.setChatPermissions({
  chat_id: chat.chatid,
  permissions: JSON.stringify({ can_send_messages: false })
});

Bot.sendMessage("Now no one can send messages.");
