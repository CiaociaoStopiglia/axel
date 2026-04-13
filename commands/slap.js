const Discord = require("discord.js")
const superagent = require('superagent');
module.exports = {
    name: 'slap',
    aliases: ['tapa'],
    run: async (client, message, args) => {
   const { body } = await superagent
     .get("https://nekos.life/api/v2/img/slap");
   link = body.neko;

   let user = message.mentions.users.first() || client.users.cache.get(args[0]);
    if (!user) {
   return message.reply('lembre-se de mencionar um usuário válido para dar um tapa!');
   }
   
   let avatar = message.author.displayAvatarURL({format: 'png'});

if (user.id === "735553380348592230" && message.author.id !== "735553380348592230") 
return message.reply(new Discord.MessageEmbed()
    .setColor("#ff0000")
    .setTitle(`Tentando dar um tapa em mim porque, eu nem to mereçendo`)
    .setDescription(`${user} deu um tapa em ${message.author}`)
      .setImage(body.url)
    .setTimestamp()
    .setFooter('pra que isso'));

  const embed = new Discord.MessageEmbed()
        .setTitle('um tapa')
        .setColor('#000000')
        .setDescription(`${message.author} acaba de de dar um tapa em ${user}`)
        .setImage(body.url)
        .setTimestamp()
        .setThumbnail(avatar)
        .setFooter('Eu divido revidar')
        .setAuthor(message.author.tag, avatar);
  await message.channel.send(embed);
 }
}