/*CMD
  command: 123e
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Channel link
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// Assuming you have a function to generate a unique link
function generateJoinLink() {
    // Generate a unique link here
    return "your_unique_link_here";
}

// Function to handle member joining
Bot.on("new_member", function(member) {
    // Check if the member is joining using the unique link
    if (member.link === "your_unique_link_here") {
        // Add the member to a database or storage to keep track
        // Set a timer to kick the member after 24 hours
        setTimeout(function() {
            // Kick the member after 24 hours
            Bot.kickMember(member);
        }, 24 * 60 * 60 * 1000); // 24 hours in milliseconds
    }
});
