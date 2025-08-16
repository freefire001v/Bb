/*CMD
  command: /del_kr
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var b = params
var ad = Bot.getProperty("ReviewsJsonList")
for (var index in ad) {
  var uniqueid = ad[index].name
  if (uniqueid == b) {
    ad.splice(parseInt(index), 1)
  }
}
Bot.setProperty("ReviewsJsonList", ad, "json")
Bot.sendMessage(" delete ")
