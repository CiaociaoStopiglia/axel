const Discord = require('discord.js');

exports.run = async (client, message, args) => {

var list = [
  'https://www.humordido.net/wp-content/uploads/2017/03/soco-na-cara-1.gif',
  'https://doragon-borurpg.weebly.com/uploads/4/9/4/8/49486677/4053385-orig_orig.gif',
  'https://media1.tenor.com/images/c7dece5cdd4cee237e232e0c5d955042/tenor.gif?itemid=4902914'
];

var rand = list[Math.floor(Math.random() * list.length)];
let user = message.mentions.users.first() || client.users.cache.get(args[0]);
if (!user) {
return message.reply('lembre-se de mencionar um usuário válido para socar! 🤦');
}
/*
message.channel.send(`${message.author.username} **acaba de dae um soco em** ${user.username}! :heart:`, {files: [rand]});
*/
let avatar = message.author.displayAvatarURL({format: 'png'});
  const embed = new Discord.MessageEmbed()
        .setTitle('soquinho basico')
        .setColor('#000000')
        .setDescription(`${message.author} acaba de dar um socão em ${user}`)
        .setImage(rand)
        .setTimestamp()
        .setFooter('tomaaaaa')
        .setAuthor(message.author.tag, avatar);
  await message.channel.send(embed);
}