/*CMD
  command: /reenterOTP
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Mail otp

  <<ANSWER
*Incorrect OTP ❌

 😄 Enter OTP Again*
  ANSWER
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
