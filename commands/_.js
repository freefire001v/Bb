/*CMD
  command: *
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

if (request.new_chat_members && request.new_chat_members[0] && request.new_chat_members[0].id) {
  var link =
    "<a href='tg://user?id=" +
    request.new_chat_members[0].id +
    " '>" +
    request.new_chat_members[0].first_name +
    "</a>";

  Api.sendMessage({
    text:
      " <b>👋 Hi " +
      link +
      " ! \n\n🙏 Welcome To Our Channel, Keep Supporting Us ✨\n\n Support Our Bots 😅 \n\n•••Social Media Booster - @Instragram_Followers_mp_bot•••\n\n•••OTP SELLER - Soon 🔜 •••</b>",
    parse_mode: "HTML",
    disable_web_page_preview: true
  });
  return;
}
