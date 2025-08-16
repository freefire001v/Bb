/*CMD
  command: /gppost2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Group Post
  answer: Send Photo to Post
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.inspect(request)
var hh = "*💝 Presenting the All New @"+bot.name+", most Cheap BB Codes and Bots Shop! \n\n🅰 Why @"+bot.name+"?*\n🅱 _Because Our Shop is Most Powerful, Stable, Advanced, having Each & Every type of Bjs/Bot for BB Bot Developers! _\n\n*🅰 Bot Features? *_\n🅱 Fully Automated Bot with Automatic Buy Bots & Codes, Automatic Deposits, Seller Panel, and Many More! \n\n_*🅰 Special Features? *_\n🅱 1) Add Your Bots to Bag, to Buy Later. \n      2) Claim Multiple Bonus : Daily, Weekly, Monthly! _*\n\n🅰 Deposit Options? \n*_🅱 Our Shop has 6 Crypto and Paytm Auto Deposit Options!_\n\n(¢) *@"+bot.name+", Available 24 hours a day and 7 days a week in your service.*"
Api.sendPhoto({
  chat_id: "@purchasealert", 
  photo: request.photo[0].file_id, 
  caption: hh, //request.captain, 
  parse_mode:"markdown", 
  disable_web_page_preview:true, 
  reply_markup:{inline_keyboard: 
    [[
    {
      text:"🤖 @"+bot.name+"",
      url:"https://telegram.me/"+bot.name+""
    }
    ]]
 }
})

Bot.sendMessage("Sent")
