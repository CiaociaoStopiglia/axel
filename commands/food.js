const Discord = require('discord.js');

exports.run = async (client, message, args) => {

var list = [
  'https://i.pinimg.com/originals/2f/3b/a8/2f3ba8aa77441f36156ad673a2fbedbe.gif',
  'https://i.pinimg.com/originals/de/24/30/de2430e32419e87c0556b5ab02627c2e.gif',
  'https://25.media.tumblr.com/df3783f59b47c9fffbd757d702b995ec/tumblr_mjmgnnppkt1qlhq6zo1_500.gif',
  'https://38.media.tumblr.com/b57f5f0029ecc7b8fa46ab250cf0eff3/tumblr_nc5rljURhS1si4e7ko1_500.gif',
  'https://thumbs.gfycat.com/JaggedUntriedCub-size_restricted.gif'
];

var rand = list[Math.floor(Math.random() * list.length)];
let user = message.mentions.users.first() || client.users.cache.get(args[0]);
if (!user) {
return message.reply('lembre-se de mencionar um usuário válido para dar a comida!');
}
/*
message.channel.send(`${message.author.username} **acaba de dar uma comida pra** ${user.username}! :heart:`, {files: [rand]});
*/
let avatar = message.author.displayAvatarURL({format: 'png'});
  const embed = new Discord.MessageEmbed()
        .setTitle('food')
        .setColor('#000000')
        .setDescription(`${message.author} acaba de dar uma comida para ${user}`)
        .setImage(rand)
        .setTimestamp()
        .setFooter('hmmmm food')
        .setAuthor(message.author.tag, avatar);
  await message.channel.send(embed);
}