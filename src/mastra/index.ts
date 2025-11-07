// src/mastra/index.ts (The FINAL, CLEAN Version)

import { Mastra } from '@mastra/core/mastra';
// REMOVED: PinoLogger, LibSQLStore, weatherWorkflow, weatherAgent, scorers

// 1. Import your working agent
import { watchmanAgent } from "./agents/watchman-agent"; 

export const mastra = new Mastra({

    // 2. ADD the bundler configuration to fix the 'axios not external' error
    bundler: {
        externals: ["axios"],
    },
    
    // 3. Register your agent
    agents: {
        watchman: watchmanAgent, 
    },
    
    // 4. REMOVED: workflows, scorers, storage, and logger configurations
    
    // Optional minimal settings
    telemetry: {
        enabled: false, 
    },
    observability: {
        default: { enabled: true }, 
    },
});