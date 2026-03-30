'use strict';

import { AgentLog, Agent } from '../models/index.js';

const up = async (queryInterface, Sequelize) => {
    try {
        console.log('Seeding agent_logs table...');
        
        // Get agents to associate with logs
        const agents = await Agent.findAll();
        
        if (agents.length === 0) {
            throw new Error('No agents found. Please seed agents first.');
        }
        
        await AgentLog.bulkCreate([
            {
                agent_id: agents[0].id,
                log_type: 'INFO',
                message: 'Agent initialized successfully',
                severity: 'LOW'
            },
            {
                agent_id: agents[0].id,
                log_type: 'TRADE_EXECUTION',
                message: 'Executed long position on SOL-PERP',
                data: { symbol: 'SOL-PERP', size: 0.5, price: 100.5 },
                severity: 'MEDIUM'
            },
            {
                agent_id: agents[1].id,
                log_type: 'INFO',
                message: 'Risk parameters updated',
                severity: 'LOW'
            }
        ], { ignoreDuplicates: true });
        
        console.log('Agent logs seeded successfully!');
        
    } catch (error) {
        console.error('Error seeding agent logs:', error);
        throw error;
    }
};

const down = async (queryInterface, Sequelize) => {
    try {
        console.log('Clearing agent_logs table...');
        await AgentLog.destroy({ where: {} });
        console.log('Agent logs cleared successfully!');
        
    } catch (error) {
        console.error('Error clearing agent logs:', error);
        throw error;
    }
};

export default { up, down };