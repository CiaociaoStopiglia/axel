const Discord = require('discord.js');

exports.run = async (client, message, args) => {

var list = [
  'https://i.pinimg.com/originals/03/da/08/03da08f64274977c06322665461430db.gif',
  'https://i.pinimg.com/originals/f8/46/11/f846110ace69e35b633cb55989341ab2.gif',
  'https://i.pinimg.com/originals/a4/3e/02/a43e0274e63e1346267ab494fe5523d3.gif'
];

var rand = list[Math.floor(Math.random() * list.length)];
let user = message.mentions.users.first() || client.users.cache.get(args[0]);
if (!user) {
return message.reply('lembre-se de mencionar um usuário válido para dar o café da manhã!');
}
/*
message.channel.send(`${message.author.username} **acaba de dar um café da manha para** ${user.username}! :heart:`, {files: [rand]});
*/
let avatar = message.author.displayAvatarURL({format: 'png'});
  const embed = new Discord.MessageEmbed()
        .setTitle('breakfast')
        .setColor('#000000')
        .setDescription(`${message.author} acaba de dar um café da manhã para ${user}`)
        .setImage(rand)
        .setTimestamp()
        .setFooter('breakfast')
        .setAuthor(message.author.tag, avatar);
  await message.channel.send(embed);
}