/*CMD
  command: /newads2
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
  Api.sendMessage({
    chat_id: ads[i],
    text: 
"<b>🤍━━━━━━━━━━━━━━━━━━━━━🍃\n\nWant To Learn  Trading 😅\n\n🔹•••Join-@Entrytraders_zone•••\n\nLimited Seats Available Join Soon •••\n\n🍃━━━━━━━━━━━━━━━━━━━━━🖤</>\n\n<i>🪽•••Bot Made By Mr.Perfect★ 🪽</>\n\n<b>༄━━━━━━━━༄⭕༄━━━━━━━━༄\n\n🌈 Here You Can Learn Binary Trading Patterns \n\n 💥Free Learning\n\n   💥Easy to Understand \n\n     💥Binary Trading etc...\n\n🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧🫧\n\n🪷 Important Pattern Like \n\n✨ Price Action \n\n  ✨ SNR Levels\n\n   ✨ MTG Risks\n\n     ✨ Money Management etc... \n\nꕥ━━━━━━━━༄⭕༄━━━━━━━━━ꕥ</>",// customised it also
    parse_mode: "html"
  })
}
Bot.run({
  command: "/newads2",
  run_after: 10//time in second
})
