/*CMD
  command: /joined2
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Force Join
  answer: 
  keyboard: 
  aliases: 🟢 joined
  group: 
CMD*/

let stat = Bot.getProperty(""+user.telegramid+"?Ban");

if (stat=="ban"){
  Bot.sendMessage("*You're Banned From Using The Bot ❌*");
}else{
  let channel = "@purchasealert";
  let id = user.telegramid
  Api.getChatMember({ 
    chat_id : channel,
    user_id : id,
    on_result :"check"
  })
}
