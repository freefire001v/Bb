/*CMD
  command: /otpchv
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Channel Verify 
  answer: *The otp was sent to Group successfully* @purchasealert
  keyboard: 
  aliases: 
  group: 
CMD*/

var enteredOTP = message
var originalOTP = User.getProperty("otpp")
if(enteredOTP != originalOTP){
return Bot.sendMessage("*Invalid OTP entered, please try again.*")
} else {
Bot.runCommand("/gtct")}
