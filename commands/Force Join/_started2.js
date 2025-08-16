/*CMD
  command: /started2
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Force Join
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

let channelsArr = [
  { username: "@manuvamovies", link: "https://t.me/manuvamovies" },
  { username: "@manuvaseries", link: "https://t.me/manuvaseries" },
  { username: "@manuvamuvi", link: "https://t.me/manuvamuvi" },
  { username: "@manuvasizoni", link: "https://t.me/manuvasizoni" },
  { username: "@manuvamovie18", link: "https://t.me/manuvamovie18" },
  { username: "@manuvamoviestore", link: "https://t.me/manuvamoviestore" }
]; //list all your channel groups here

var randomIndex = Libs.Random.randomInt(0, 6); //replace with the number of channels in the list above

var gett = channelsArr[randomIndex];
let channel = gett.username;
let chlnlink = gett.link;
let userid = user.telegramid;

if ( !params ) {
  User.setProp("links", chlnlink);
  User.setProp("channel", channel);
  Api.getChatMember({
    chat_id: channel,
    user_id: userid,
    on_result: "/isjoined2"
  });
  return;
}
