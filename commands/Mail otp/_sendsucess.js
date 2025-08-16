/*CMD
  command: /sendsucess
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Mail otp
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var result = JSON.parse(content)
var status = result.status

if (status == "error"){
  var info = result.message
  // Api.sendMessage({chat_id: "adminid",text: info,parse_mode:"Markdown"}}) 
  Bot.sendMessage("Error, check your email and try again!")
Bot.rumCommand("/mailOTP")
} else {
  Bot.sendMessage("Email sent successful")
  Bot.runCommand("/enterOTP")
}
