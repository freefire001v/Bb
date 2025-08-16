/*CMD
  command: /ping2
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Group Help
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

let msg_id = options.result.message_id;
Bot.editMessage("*..*", msg_id);
Bot.editMessage("*...*", msg_id);
Bot.editMessage("*ᴄ*", msg_id);
Bot.editMessage("*ᴄʜ*", msg_id);
Bot.editMessage("*ᴄʜᴇ*", msg_id);
Bot.editMessage("*ᴄʜᴇᴄ*", msg_id);
Bot.editMessage("*ᴄʜᴇᴄᴋ*", msg_id);
Bot.editMessage("*ᴄʜᴇᴄᴋɪ*", msg_id);
Bot.editMessage("*ᴄʜᴇᴄᴋɪɴ*", msg_id);
Bot.editMessage("*ᴄʜᴇᴄᴋɪɴɢ*", msg_id);
Api.deleteMessage({
    message_id: msg_id
  })
Bot.runCommand("/ping3");
