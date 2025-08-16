/*CMD
  command: /wallet
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Withdraw 

  <<ANSWER
* 🖤 Sᴇɴᴅ Yᴏᴜʀ UPI I'ᴅ Fᴏʀ Wɪᴛʜᴅʀᴀᴡ* 

*🖤 Tʜɪs UPI I'ᴅ ɪs Usᴇᴅ Fᴏʀ Fᴜᴛᴜʀᴇ Wɪᴛʜᴅʀᴀᴡᴀʟ*
  ANSWER
  keyboard: 
  aliases: 
  group: 
CMD*/

var wallet = User.getProperty("wallet")
var wallet = User.setProperty("wallet", message, "string")
Bot.sendMessage("*UPI ID Set :* "+message+"")
Bot.runCommand("M")
