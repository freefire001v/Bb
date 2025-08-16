/*CMD
  command: /ip
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Other
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if(!params){
  Bot.sendMessage("Send Like This /ip Ip Adress")
return
}
HTTP.get({
  url: "https://api.i-tools.site/geo-ip/?ip="+params+"",
  success: "/ip2"})
