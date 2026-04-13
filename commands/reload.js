exports.run = (client, message, args) => {
  let user = message.author;
  if (user.id !== '736004562472665138') {
    return message.channel.send(`<a:ex_zdiscord:766262001152294924>  **┃**  ***Este comando só pode ser utilizado pelo meu Criador!***`);
  }
  
  if (args.length === 0) return message.channel.send(`<a:ex_zdiscord:766262001152294924>  **┃**  ***Utilize assim: \`ex r <Comando>\`***`);
  
  try {
    delete require.cache[require.resolve(`./${args[0]}`)];
  } catch (e) {
    return message.channel.send(`<a:ex_zdiscord:766262001152294924>  **┃**  ***O Comando \`${args[0]}\` não foi encontrado!***`);
  }
  
  message.channel.send(`<a:ex_zdisco:761652494266138644>  **┃**  ***O Comando de \`${args[0]}\` foi Recarregado com Sucesso!***`);
  
}