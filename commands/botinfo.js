const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("botinfo")
.setColor('#ffffff')
.setDescription("oii! meu nome é axel tenho 18 anos sou um guaxinim como pode ver ksks (na verdade um botguaxinim ksksks) sou um bot brasileiro com muitas funçoes para diversão, pq simplesmente sou um bot para diversão, amo ter amigos!! (alguns dos meus amigos é o guiabot feito por Pfgame e o cubeiros do Gameplay912.) \n \n" +

"• <:568466408250408970:791728015217262593> meu criador: johnny art4 #6559 \n \n" +

"• <:568466409101852692:791728039255080990> feito com: node js. \n \n" +

"• <:568466397596876800:791728065197113374> prefixo: aa! \n \n" +
 
"• <:568466397760323614:791741097927770143> linguagem: js \n \n" +

"• [clique aqui para me seguir no insta](https://www.instagram.com/axel_bot_7/?hl=pt-br) \n \n" +

"• [clique aqui para me dar aquele super follow](https://twitter.com/AxelBot7) \n \n" +

"• [link do invite](https://discord.com/oauth2/authorize?client_id=736996895376801794&scope=bot&permissions=0) \n \n" +

"• [**clique aq para votar em mim**](https://zuraaa.com/bots/736996895376801794/votar) \n \n" +

"**meus dadinhos**: \n" +
"• <:568466409030680598:784748129853112340> tenho 18 anos \n" +
"• <:568466409030680598:784748129853112340> tenho muitos amigos como virar la em cima ksks \n" +
"• <:568466409030680598:784748129853112340> sou um bot que gosta muito de ter amigos \n" +
"• <:568466409030680598:784748129853112340> solteiro infelizmente :< \n" +
"• <:568466409030680598:784748129853112340> meu amor é infinito pelos fãs \n \n" +

"• Amos meus amigos")
.setThumbnail("https://images-ext-2.discordapp.net/external/naI87iOuY9lms9LXHYmmk1-nbxxKncppx9i1j2PTk3o/%3Fsize%3D1024/https/cdn.discordapp.com/avatars/736996895376801794/690b318fb878884a8aa7df8ca93b63fd.png?width=512&height=512")
.setFooter("vms conversar rapazeada")

message.channel.send(sla)

}