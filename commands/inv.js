const Discord = require('discord.js');
const db = require('quick.db');

module.exports = {
  name: 'inventory',
  aliases: ['inventario', 'inv', 'bolsa', 'bag'],
  async run (client, message, args) {

    let user = message.author || message.mentions.users.first();
    let inv = db.get(`${user.id}.itens`);
    let spiderEmoji = ":spider_web:"

    if (inv == null) inv = `Não tem nada ${spiderEmoji}`;

    let invEmbed = new Discord.MessageEmbed()
      .setColor('RANDOM')
      .setTitle(`Inventário de ${user.username}`)
      .setDescription(inv)

    message.channel.send(invEmbed)
  },
};