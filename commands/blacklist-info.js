const { SlashCommandBuilder, PermissionsBitField, EmbedBuilder } = require("discord.js");

module.exports = {
    name: "blacklist-info",
    description: "Afficher les informations d'un membre blacklist-rank",
    aliases: ["bl-info"],
    arguments: '<member>',
    permissions: [PermissionsBitField.Flags.Administrator],
    guildOwnerOnly: false,
    botOwnerOnly: true,
    hide: false,
    async execute(client, message, args) {
        const member = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
        
        if (!member)
            return message.channel.send(`Aucun membre de trouve pour \`${args[0] ?? 'rien'}\`.`).catch(() => {});

        if (!client.db[message.guild.id]) 
            client.db[message.guild.id] = {};

        const blacklistData = client.db[message.guild.id][member.id];

        if (!blacklistData) 
            return message.channel.send(`${member} n'est pas blacklist-rank`).catch(() => {});

        const moderator = client.users.cache.get(blacklistData.moderatorId) || await client.users.fetch(blacklistData.moderatorId).catch(() => null);
        const timestamp = Math.floor(blacklistData.timestamp / 1000);

        const embed = new EmbedBuilder()
            .setColor("#ff0000")
            .setTitle("Informations Blacklist-Rank")
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .addFields(
                { name: "👤 Membre", value: `${member.user} (\`${member.user.displayName}\` | \`${member.id}\`)`, inline: false },
                { name: "🛡️ Blacklisté par", value: moderator ? `${moderator} (\`${moderator.displayName}\` | \`${moderator.id}\`)` : "Inconnu", inline: false },
                { name: "📅 Date", value: `<t:${timestamp}:R>`, inline: false },
                { name: "📝 Raison", value: blacklistData.reason ?? "Aucune raison fournie", inline: false }
            )
            .setTimestamp();

        message.channel.send({ embeds: [embed] }).catch(() => {});
    },

    async executeSlash(client, interaction) {
        const member = interaction.options.getMember("membre");

        if (!member)
            return interaction.reply({ content: "Aucun membre de trouve", flags: 64 }).catch(() => {});

        if (!client.db[interaction.guild.id])
            client.db[interaction.guild.id] = {};

        const blacklistData = client.db[interaction.guild.id][member.id];

        if (!blacklistData)
            return interaction.reply({ content: `${member} n'est pas blacklist-rank`, flags: 64 }).catch(() => {});

        const moderator = await client.users.fetch(blacklistData.moderatorId).catch(() => null);
        const timestamp = Math.floor(blacklistData.timestamp / 1000);

        const embed = new EmbedBuilder()
            .setColor("#ff0000")
            .setTitle("Informations Blacklist-Rank")
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .addFields(
                { name: "👤 Membre", value: `${member.user} (\`${member.user.displayName}\` | \`${member.id}\`)`, inline: false },
                { name: "🛡️ Blacklisté par", value: moderator ? `${moderator} (\`${moderator.displayName}\` | \`${moderator.id}\`)` : "Inconnu", inline: false },
                { name: "📅 Date", value: `<t:${timestamp}:R>`, inline: false },
                { name: "📝 Raison", value: blacklistData.reason || "Aucune raison fournie", inline: false }
            )
            .setTimestamp();

        interaction.reply({ embeds: [embed] }).catch(() => {});
    },
    get data() {
        return new SlashCommandBuilder()
            .setName(this.name)
            .setDescription(this.description)
            .addUserOption(option =>
                option.setName("membre")
                    .setDescription("Le membre dont afficher les informations")
                    .setRequired(true));
    }
};
