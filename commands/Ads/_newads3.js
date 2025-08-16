/*CMD
  command: /newads3
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Ads
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var ads = Bot.getProperty("Ads System")

for (var i in ads) {
  Api.sendVideo({
    video:"https://t.me/ddddddd7890/31",
    chat_id: ads[i],
    caption:
      "<b>🤍━━━━━━━━━━━━━━━━━━━━━🍃\n\nSupport Our Bots 😅\n\n🔹•••Social Media Booster- @Instragram_Followers_mp_bot•••\n\n🔹•••OTP SELLER - Soon 🔜 •••\n\n🍃━━━━━━━━━━━━━━━━━━━━━🖤</>\n\n<i>🪽•••Bot Made By Mr.Perfect★ 🪽</>\n\n<b>༄━━━━━━━━༄⭕༄━━━━━━━━༄\n\n🌈 Here You Can Get All SocialMedia Hikes \n\n 💥Followers\n\n   💥Likes \n\n     💥Comment etc...\n\n🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧\n\n🪷 SocialMedia Platforms Like \n\n✨ Instragram \n\n  ✨ Telegram\n\n   ✨ YouTube\n\n     ✨ Facebook etc... \n\nꕥ━━━━━━━━༄⭕༄━━━━━━━━━ꕥ</>", // customised it also
    parse_mode: "html"
  })
}
Bot.run({
  command: "/newads3",
  run_after:10 //time in second
})
