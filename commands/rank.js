const {MessageEmbed} = require('discord.js')
module.exports.run = async (client, message, args) => {
let array = [] // criando uma array sem nada
client.users.cache.forEach(user => { // fazendo um loop para cada usuário do seu bot
const fetched = require('quick.db').fetch(`money_${user.id}`) // dando fetch nos usuários do seu bot com o dinheiro.
array.push({id: user.id, money: fetched}) // dando push na array que retorna o id do user e o dinheiro dele
})


const values = array.sort((b, a) => a.money - b.money).filter(money => money.money !== null) // fazendo com que a array fique organizada do top 1 com mais dinheiro até o top 10

if(values.length > 10) {
values = values.slice(0, 10)
} 

const embed = new MessageEmbed()
.setTitle('RANK de golds')
.setColor('RANDOM')
.setFooter('rank de golds 🌟')
.setTimestamp()


//embed feita por Leonardo#5155
// faça uma embed
for(let i = 0; i < values.length; i++) { // fazendo um loop do tamanho da array dos valores de usuários.
embed.addField(`TOP ${i + 1} - ${client.users.cache.get(values[i].id).tag}`, `${values[i].money} golds 🌟 `) // adicionando um field a embed 
}

message.channel.send(embed)
}