/*CMD
  command: ➡️ Next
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

var mode = Bot.getProperty("mode");
if (mode == "On") {
  Bot.sendMessage("*⚠️Bot Is Currently On Maintenance Mode. Please Come Back Later.*");
  return;
}
Bot.sendKeyboard(
    "ℹ️ Info & Faqs\n☄️ Update,😍 Suggest New\n⚒ fixed,⚙ setting\n◀️ Back",
    "*💖 Welcome to Extra Menu*"
  )
