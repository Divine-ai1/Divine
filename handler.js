const fs = require("fs");
const path = require("path");

module.exports = (client) => {
  client.commands = new Map();

  const folders = fs.readdirSync(path.join(__dirname, "commands"));

  for (const folder of folders) {
    const files = fs.readdirSync(`./commands/${folder}`).filter(f => f.endsWith(".js"));

    for (const file of files) {
      const command = require(`./commands/${folder}/${file}`);
      client.commands.set(command.name, command);
      console.log(`Loaded ${command.name}`);
    }
  }
};
