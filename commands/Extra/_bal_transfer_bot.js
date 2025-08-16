/*CMD
  command: /bal_transfer_bot
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Extra
  answer: Enter Amount to Transfer 
  keyboard: 
  aliases: 
  group: 
CMD*/


function isNumeric(n) {
    return !isNaN(parseFloat(n)) && isFinite(n)
  }

var txt = request.text;
var uid = request.reply_to_message.from.id;
var fuid = request.reply_to_message.from.first_name;
var options = { reply_to_message_id: request.message_id };

if(txt.startsWith("Send ")){
var amount = txt.replace("Send ", "");

if (!isNumeric(amount)) {
    Bot.sendMessage("*Dear* ["+user.first_name+"](tg://user?id="+user.telegramid+"), *💔 Send Valid Number*", options);
return;
  }


var balance = Libs.ResourcesLib.userRes("balance");
var rbalance = Libs.ResourcesLib.anotherUserRes("balance", uid);
if(balance.value()<amount){
Bot.sendMessage("*Hey* ["+user.first_name+"](tg://user?id="+user.telegramid+"), *💰 Insufficient Balance « "+balance.value().toFixed(2)+"»*", options);
return;
}

if(amount<1){
Bot.sendMessage("*Hello* ["+user.first_name+"](tg://user?id="+user.telegramid+"), *🛑 The Amount Sent Must Be At Least 1 Coins*", options);
return;
}

if(uid==bot.token.substr(0, 10)){
Bot.sendMessage("*Hello* ["+user.first_name+"](tg://user?id="+user.telegramid+"),* 😁 Na Churi Se Na Talwar Se, Apun Darta He To Bas Admin Ji Ki War Se*", options);
return;
}

amount = parseFloat(amount).toFixed(2);
balance.add(-amount);
rbalance.add(+amount);
Bot.sendMessage("*🥳 \\+"+amount+" Coins*\n\n🛣️ ["+user.first_name+"](tg://user?id="+user.telegramid+") *«"+balance.value().toFixed(2)+"» →→* ["+fuid+"](tg://user?id="+uid+") *«"+rbalance.value().toFixed(2)+"»*", options);
}
