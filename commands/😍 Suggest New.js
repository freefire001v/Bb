/*CMD
  command: 😍 Suggest New
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER
*Please Suggest Some New Features And Improvements For Our Bot*


_Send You Suggetion_
  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Automatic fix
var msg;

// Automatic fix
var msg;

var admin_chat = Bot.getProperty("admin_chat");

if(!admin_chat){
  Bot.sendMessage("Sorry. Bot have not admin now");
  return // exit
}

var user_link = Libs.commonLib.getLinkFor(user)

/*msg = "Message from: " + user_link +
     "\n" +
      message +
     "\n/reply" + user.telegramid;
*/
var txt = "*📣 New Suggestion Come From User* "+user_link+"\n\n"+message+""
Bot.sendInlineKeyboardToChatWithId(
  admin_chat, [{title:"↩️ Reply to "+user.first_name+"", command:"/reply1 "+user.telegramid+""}] , 
  txt
);


Api.forwardMessage({ 
 chat_id: admin_chat,
 from_chat_id: user.telegramid,
 message_id: request.message_id
});


Bot.sendMessage("*Suggestion was sended successfully. Thanks For Your Suggestion 😃*");
