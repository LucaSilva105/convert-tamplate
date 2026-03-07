// Configuration file for WhatsApp Bot
module.exports = {
    // Auto-response settings
    autoResponse: {
        enabled: true,
        onlyWhenOffline: false, // Set to true to respond only when you're offline
        ignoreGroups: true, // Don't respond in group chats
        ignoreBroadcast: true, // Don't respond to broadcast messages
    },

    // Response messages (you can customize these)
    responses: {
        greeting: {
            keywords: ['oi', 'olá', 'ola', 'hey', 'bom dia', 'boa tarde', 'boa noite'],
            reply: 'Olá! 👋 Como posso ajudar você hoje?'
        },
        farewell: {
            keywords: ['tchau', 'até logo', 'até mais', 'bye', 'adeus'],
            reply: 'Até logo! Tenha um ótimo dia! 👋'
        },
        thanks: {
            keywords: ['obrigado', 'obrigada', 'valeu', 'agradeço'],
            reply: 'De nada! 😊 Estou aqui para ajudar!'
        },
    },

    // Default message when no keyword matches
    defaultMessage: {
        enabled: true,
        text: 'Recebi sua mensagem! Vou responder assim que possível. 📱'
    },

    // Typing simulation
    typingSimulation: {
        enabled: true,
        minDelay: 1000, // minimum delay in ms
        maxDelay: 3000, // maximum delay in ms
    },

    // Mark messages as read
    markAsRead: true,

    // Logging
    logging: {
        enabled: true,
        logMessages: true,
        logErrors: true,
    },

    // Business hours (optional - respond only during specific hours)
    businessHours: {
        enabled: false,
        timezone: 'America/Sao_Paulo',
        schedule: {
            monday: { start: '09:00', end: '18:00' },
            tuesday: { start: '09:00', end: '18:00' },
            wednesday: { start: '09:00', end: '18:00' },
            thursday: { start: '09:00', end: '18:00' },
            friday: { start: '09:00', end: '18:00' },
            saturday: { start: '09:00', end: '13:00' },
            sunday: null, // Closed on Sundays
        },
        outsideHoursMessage: 'No momento estou fora do horário de atendimento. Retornarei em breve!'
    }
};
