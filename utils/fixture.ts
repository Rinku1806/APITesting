import { test as base } from '@playwright/test';
import { RequestHandler } from '../utils/request-handler'
import { APILogger } from './logger';
import { setCustomExpectLogger } from '../utils/custom-expect'
import { config } from '../api-test.config'
import { createToken } from '../helpers/createToken';



type ApiFixtures = { api: RequestHandler, config: typeof config }
export type WorkerFixtures = { authToken: string }
export const test = base.extend<ApiFixtures, WorkerFixtures>({
    authToken: [async ({ }, use) => {
        const authToken = await createToken(config.email, config.password)
        await use(authToken)
    }, { scope: 'worker' }],

    // api is the first fixture // use is function that wraps task execution
    api: async ({ request, authToken }, use) => {
        const logger = new APILogger();
        setCustomExpectLogger(logger)
        const requestHandler = new RequestHandler(request, config.testUrl, logger, authToken)
        await use(requestHandler)
    },

    config: async ({ }, use) => {
        await use(config)
    }
})

