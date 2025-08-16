/*CMD
  command: withdrawbbb
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Withdraw 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/


let balance = Libs.ResourcesLib.userRes("balance")
if(parseFloat(balance.value().toFixed()) < 10){
    Bot.sendMessage("⚠️* 𝑾𝒊𝒕𝒉𝒅𝒓𝒂𝒘 𝒊𝒔 𝒍𝒐𝒄𝒌𝒆𝒅 \n\n 𝒀𝒐𝒖 𝒎𝒖𝒔𝒕 𝒏𝒆𝒆𝒅"+minwt+""+cur+"𝒕𝒐 𝒎𝒂𝒌𝒆 𝒘𝒊𝒕𝒉𝒅𝒓𝒂𝒘* ")
}
else{
let stat = Bot.getProperty(""+user.telegramid+"")
let wdinfo = Bot.getProperty("wdInfo")
if (stat=="ban"){
Bot.sendMessage("*You're Ban*")
}else{
let balance = Libs.ResourcesLib.userRes("balance")
let withdrawn = Libs.ResourcesLib.userRes("withdrawn")
var wallet = User.getProperty("wallet")
if( wallet == undefined ){
Bot.sendMessage("*⚠️𝙋𝙡𝙚𝙖𝙨𝙚 𝙨𝙚𝙩 𝙮𝙤𝙪𝙧 𝙐𝙋𝙄 𝙄'𝙙 *")
}else{
Bot.sendKeyboard("⛔️ 𝐂𝐀𝐍𝐂𝐄𝐋","*❤️ Eɴᴛᴇʀ ᴀᴍᴏᴜɴᴛ ʏᴏᴜ ᴡᴀɴᴛ ᴛᴏ ᴡɪᴛʜᴅʀᴀᴡ :*")
Bot.runCommand("/withdraw2in")
}
}}

