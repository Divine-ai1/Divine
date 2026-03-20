module.exports = {
  name: "kick",
  run: async (client, message, args) => {
    if (!message.member.permissions.has("KickMembers"))
      return message.reply("No permission");

    const user = message.mentions.members.first();
    if (!user) return message.reply("Mention user");

    await user.kick();
    message.reply("User kicked ✅");
  }
};
