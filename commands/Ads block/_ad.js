/*CMD
  command: /ad
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Ads block
  answer: #AD
  keyboard: 
  aliases: #ad, claim
  group: 
CMD*/

var blockad = User.getProperty("bloockad")
if(blockad == undefined){
User.setProperty("blockad","done","string")
HTTP.get({
url:"https://alwayspolite.up.railway.app/adsblocker/set?token="+bot.token,
success:"/blkad"})

return
}
Bot.sendMessage("*You Bot Already Added*")
