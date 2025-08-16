/*CMD
  command: /genlink
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Channel link
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var invlink = options.result.invite_link
User.setProperty("removet5", user.telegramid);
Bot.sendMessage("*🌟Private Link: "+invlink+"\n\n⚠️Note: above link is vaild for only 1 member.*")
Bot.run({
  command: "/removet1",
  run_after: 1* 1* 1* 60* 5,
})

