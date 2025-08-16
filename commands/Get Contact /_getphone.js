/*CMD
  command: /getphone
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Get Contact 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var keyboard = [
    [{
        text: "💢 Share Contact",
        request_contact: true
    }]
]
Api.sendMessage({
    text: "© Share your Contact in order to use this Bot , it's just a Phone Number Verification\n\n⚠️ Note : We will never share your Details with anyone",
    parse_mode: "markdown",
    reply_markup: {
        keyboard: keyboard,
        resize_keyboard: true
    }
})
Bot.runCommand("/sendphone")
