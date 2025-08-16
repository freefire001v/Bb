/*CMD
  command: 💲UPI
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Withdraw 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var wallet = User.getProperty("wallet")
if (wallet == undefined){
var button1 = [{ title : "🚧 𝐒𝐄𝐓 𝐖𝐀𝐋𝐋𝐄𝐓 🚧" , command : "/wallet" }]
Bot.sendInlineKeyboard(button1, "*💡  𝐘𝐎𝐔𝐑 𝐂𝐔𝐑𝐑𝐄𝐍𝐓𝐋𝐘 𝗨𝗣𝗜 𝗶𝗱 𝐈𝐒 : '*none*'\n\n𝐈𝐓 𝐖𝐈𝐋𝐋 𝐁𝐄 𝐔𝐒𝐄𝐃 𝐅𝐎𝐑 𝐀𝐋𝐋 𝐅𝐔𝐓𝐔𝐑𝐄 𝐖𝐈𝐓𝐇𝐃𝐑𝐀𝐖𝐋𝐒.*")
} else {
var button2 = [{ title : "🚧𝐂𝐇𝐀𝐍𝐆𝐄 𝐖𝐀𝐋𝐋𝐄𝐓🚧" , command : "/wallet" }]
Bot.sendInlineKeyboard(button2, "*💡 𝐘𝐎𝐔𝐑 𝐂𝐔𝐑𝐑𝐄𝐍𝐓𝐋𝐘 𝗨𝗣𝗜 𝗶𝗱 𝐈𝐒 : *'"+wallet+"'*\n\n𝐈𝐓 𝐖𝐈𝐋𝐋 𝐁𝐄 𝐔𝐒𝐄𝐃 𝐅𝐎𝐑 𝐀𝐋𝐋 𝐅𝐔𝐓𝐔𝐑𝐄 𝐖𝐈𝐓𝐇𝐃𝐑𝐀𝐖𝐋𝐒.*")
}
