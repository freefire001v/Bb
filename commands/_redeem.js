/*CMD
  command: /redeem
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
  text: "☣️ Checking Your Code........... ",
  on_result: "/redeem_2"
})
Bot.runCommand("/redeem_3 " + params)

