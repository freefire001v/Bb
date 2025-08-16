/*CMD
  command: /replyadmin_sos
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Broadcast 
  answer: ❗* Eɴᴛᴇʀ ᴍᴇssᴀɢᴇ ᴛᴏ sᴇɴᴅ ᴍᴇssᴀɢᴇ ᴛᴏ ᴀᴅᴍɪɴ *
  keyboard: 
  aliases: 
  group: 
CMD*/

var admin_chat = Bot.getProperty("adminID") 

var user_link = Libs.commonLib.getLinkFor(user)

/*msg = "Message from: " + user_link +
     "\n" +
      message +
     "\n/reply" + user.telegramid;
*/
var txt = "*📣 Nᴇᴡ sᴜᴘᴘᴏʀᴛ ᴍᴇssᴀɢᴇ ᴄᴀᴍᴇ ғʀᴏᴍ ᴜsᴇʀ* "+user_link+"\n\n"+message+""
Bot.sendInlineKeyboardToChatWithId(
  admin_chat, [{title:"♧︎︎︎ Rᴇᴘʟʏ Tᴏ ♧︎︎︎"+user.first_name+"", command:"/bcreply "+user.telegramid+""}] , 
  txt
);


Api.forwardMessage({ 
 chat_id: admin_chat,
 from_chat_id: user.telegramid, 
 message_id: request.message_id
});


Bot.sendMessage("*Message was sent successfully you will get your reply shortly*");
