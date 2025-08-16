/*CMD
  command: /enterOTP
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Mail otp
  answer: *The otp was sent to your mail successfully, please enter the OTP*
  keyboard: 
  aliases: 
  group: 
CMD*/

var enteredOTP = message
var originalOTP = User.getProperty("otp")
if(enteredOTP != originalOTP){
return Bot.runCommand("/reenterOTP")
} else {
/*var key = Bot.getProperty("Chan")
var id = user.telegramid
Api.getChatMember({
  chat_id: key,
  user_id: id,
  on_result: "/isjoined"})}*/
Bot.runCommand("/chotp")}
