/*CMD
  command: /logsin
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Login/signup
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var bu = [[{ title: "♻️ Log In", command: "log" }],[{ title: "🌸 Register", command: "signin" }],[{ title: "😔 Forget Password", command: "copsigin" }]]

var te = "*👋Hello Sir Welcome To Our Bot\n\n🌟If You Already Have A Account Then Click On Sign Up\n\n🧾If You Want To Create New Account So Click On Register\n\n😢 Click Forget Password To Get Account Details*"

Bot.sendInlineKeyboard(bu,te)

