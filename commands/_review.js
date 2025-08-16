/*CMD
  command: /review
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

//let adm = Bot.getProperty("admin_chat");

if (user.telegramid != 5612915496) {
  Bot.sendMessage("Not admin");
  return;
}

if (params) {
  let oke = Bot.getProperty(params);
  if (!oke) {
    Bot.sendMessage("Approval ID not available");
    return;
  }

  var rrr = oke.split("#-#-#");
  var json1 = { date: rrr[0], name: rrr[1], id: rrr[2], Reviews: rrr[3] };
  var nn = rrr[2];
  var ary = Bot.getProperty("ReviewsJsonList");
  var arr = ary ? ary : [];
  var okjs = {
    name: nn
  };
  arr.push(okjs);
  Bot.setProperty("ReviewsJsonList", arr, "json");
  Bot.setProperty("reviews" + nn, json1);
  Bot.setProperty("Review_le" + nn, true);
  Bot.sendMessage("Review added to the Bot");
  return;
} p
