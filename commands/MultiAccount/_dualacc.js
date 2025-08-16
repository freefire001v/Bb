/*CMD
  command: /dualacc
  help: 
  need_reply: 
  auto_retry_time: 
  folder: MultiAccount
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var verify = User.getProperty("verify")
if(verify){
Bot.runCommand("/started")
return}

var url2 = Libs.Webhooks.getUrlFor({
  command: "onWebhook",
  user_id: user.id
})

var webPage = "https://api.jobians.top/captcha/verify?webhookUrl=" + encodeURIComponent(url2)

Bot.sendMessage("ℹ️ [Please Verify Yourself By Clicking This Link\n⚠️ Don't Use VPN]("+webPage+")",{ disable_web_page_preview: true })
