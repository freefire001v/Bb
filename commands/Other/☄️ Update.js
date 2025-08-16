/*CMD
  command: ☄️ Update
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Other

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.sendMessage("*Updating . . .*",
{
on_result: "update", is_reply: false}
);
