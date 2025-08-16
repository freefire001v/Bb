/*CMD
  command: /iteration
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Admin Panel
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var percentage = ((iteration_quota.progress / iteration_quota.limit) * 100).toFixed(2);
var totalChar = 25;
var occupied = "";
var begin = "[ ";
var end = " ] ";
for (let i = 0; i < percentage / 4; i++) {
  occupied += "█";
}
var blank = "";
if (occupied.length < totalChar) {
  let remaining = totalChar - occupied.length;
  for (let j = 1; j <= remaining; j++) {
    blank += "░";
  }
}

var all = begin + occupied + blank + end;
Bot.sendMessage("Total Iterations : " + iteration_quota.limit + "\nUsed: " + iteration_quota.progress + " (" + percentage + "%) " + all, { parse_mode: "html" });
