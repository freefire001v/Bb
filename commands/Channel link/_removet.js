/*CMD
  command: /removet
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Channel link
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// Assuming the user's ID is stored in a variable called userId

// Set a timeout for 24 hours (24 hours * 60 minutes * 60 seconds * 1000 milliseconds)
setTimeout(function() {
    // Code to remove the user after 24 hours
    Api.removeUser({
        user_id: userId,
        // Additional options if needed
    });
}, 24 * 60 * 60 * 1000);
