const { SlashCommandBuilder, PermissionsBitField, EmbedBuilder } = require("discord.js");

module.exports = {
    name: "blacklist-rank",
    description: "Ajouter un membre à la blacklist-rank",
    aliases: ["bl-rank"],
    arguments: '<member>',
    permissions: [PermissionsBitField.Flags.Administrator],
    guildOwnerOnly: false,
    botOwnerOnly: true,
    hide: false,
    
    async execute(client, message, args) {
        const member = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
        
        if (!member)
            return message.channel.send(`Aucun membre de trouve pour \`${args[0] ?? 'rien'}\`.`).catch(() => {});

        const reason = args.slice(1).join(" ") || "Aucune raison fournie";

        if (!client.db[message.guild.id]) 
            client.db[message.guild.id] = {};

        if (client.db[message.guild.id][member.id])
            return message.channel.send(`${member} n'est pas blacklist-rank`).catch(() => {});

        client.db[message.guild.id][member.id] = {
            userId: member.id,
            moderatorId: message.author.id,
            reason: reason,
            timestamp: Date.now()
        };
        client.saveDB();

        member.roles.set([]).catch(() => {});
        message.channel.send(`${member} a ete **blacklist rank**`)
    },

    async executeSlash(client, interaction) {
        const member = interaction.options.getMember("membre");
        const reason = interaction.options.getString("raison") || "Aucune raison fournie";

        if (!member)
            return interaction.reply({ content: "Aucun membre de trouve", flags: 64 }).catch(() => {});

        if (!client.db[interaction.guild.id]) 
            client.db[interaction.guild.id] = {};

        if (client.db[interaction.guild.id][member.id])
            return interaction.reply({ content: `${member} n'est pas blacklist-rank`, flags: 64 }).catch(() => {});

        client.db[interaction.guild.id][member.id] = {
            userId: member.id,
            moderatorId: interaction.user.id,
            reason: reason,
            timestamp: Date.now()
        };
        client.saveDB();

        member.roles.set([]).catch(() => {});
        interaction.reply(`${member} a ete **blacklist rank**`)
    },

    get data() {
        return new SlashCommandBuilder()
            .setName(this.name)
            .setDescription(this.description)
            .addUserOption(option =>
                option.setName("membre")
                    .setDescription("Le membre à ajouter à la blacklist-rank")
                    .setRequired(true))
            .addStringOption(option =>
                option.setName("raison")
                    .setDescription("La raison de la blacklist-rank")
                    .setRequired(false));
    }
};
