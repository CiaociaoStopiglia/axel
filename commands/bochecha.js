const Discord = require('discord.js');

exports.run = async (client, message, args) => {

var list = [
  'https://i.pinimg.com/originals/03/0e/fe/030efe9e85248b4911d8e7035a487114.gif',
  'https://4.bp.blogspot.com/--jHd9G1Dkoc/Uq3hqIV-5XI/AAAAAAAAAOE/iCxNPKWpxjg/s1600/Ano-Natsu-de-Matteru-Episode-11-gif1.gif',
  'https://pandatoryu.files.wordpress.com/2013/03/magi-gif-morgiana-bochechas-de-thenugu-visite-pandatoryu.gif'
];

var rand = list[Math.floor(Math.random() * list.length)];
let user = message.mentions.users.first() || client.users.cache.get(args[0]);
if (!user) {
return message.reply('lembre-se de mencionar um usuário válido para beijar na bochecha! 🤦');
}
/*
message.channel.send(`${message.author.username} **acaba de beijar** ${user.username}! :heart:`, {files: [rand]});
*/
let avatar = message.author.displayAvatarURL({format: 'png'});
  const embed = new Discord.MessageEmbed()
        .setTitle('Kiss')
        .setColor('#000000')
        .setDescription(`${message.author} acaba de dar um beijinho na bochehca ${user}`)
        .setImage(rand)
        .setTimestamp()
        .setThumbnail(avatar)
        .setFooter('owwwwwn q casal lindoo!')
        .setAuthor(message.author.tag, avatar);
  await message.channel.send(embed);
}