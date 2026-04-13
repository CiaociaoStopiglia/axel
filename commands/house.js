const Discord = require('discord.js');

exports.run = async (client, message, args) => {

var list = [
  'https://i.pinimg.com/originals/58/e3/99/58e3992eb64f2a5e9874bb60fbc8ac85.gif',
  'https://i.pinimg.com/originals/51/59/bc/5159bce935681bfd4076c057e5901ab4.gif',
  'https://thumbs.gfycat.com/TintedVigilantDutchshepherddog-size_restricted.gif'
];

var rand = list[Math.floor(Math.random() * list.length)];
let user = message.mentions.users.first() || client.users.cache.get(args[0]);
if (!user) {
return message.reply('lembre-se de mencionar um usuário válido para dar a casa!');
}
/*
message.channel.send(`${message.author.username} **acaba de dar uma casa para** ${user.username}! :heart:`, {files: [rand]});
*/
let avatar = message.author.displayAvatarURL({format: 'png'});
  const embed = new Discord.MessageEmbed()
        .setTitle('house')
        .setColor('#000000')
        .setDescription(`${message.author} acaba de dar uma casa para ${user}`)
        .setImage(rand)
        .setTimestamp()
        .setThumbnail(avatar)
        .setFooter('house sortida ksks')
        .setAuthor(message.author.tag, avatar);
  await message.channel.send(embed);
}