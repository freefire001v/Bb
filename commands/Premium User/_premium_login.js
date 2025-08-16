/*CMD
  command: /premium_login
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Premium User
  answer: *Send Your Login Password  🔑 *
  keyboard: 
  aliases: 
  group: 
CMD*/

var id = 5798456555
if(message == id){
var key = [[{title:"🔄 Change password",command:"/addb"},{title:"🎙 Broadcast",command:"/broke"}],[{title:"💰 Coinpayment",command:"/key1"},{title:"⚙️ currency",command:"/cur"}],[{title:"NEX", command:"/ADDN"},{title:"📊  Statistic",command:"/fakes"}]]
Bot.sendInlineKeyboard(key,"*hi "+user.first_name+" welcome to admin panel please use carefully*")
return
}
Bot.sendMessage(" ⭕ wrong password")
