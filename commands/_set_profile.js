/*CMD
  command: /set_profile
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

Api.sendMessage({
  text:
    "<b>➡️ Send Your Profile Pic</b>\n\n<i>Or Send /default For Default Profile Pic\n\nSend /profile_pic for Setting Your Profile Pic Here</i> ",
  parse_mode: "html"
})
Bot.runCommand("/set_profile#2")

