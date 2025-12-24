import { request } from '@playwright/test'
import { APILogger } from '../utils/logger'
import { RequestHandler } from '../utils/request-handler'
import { config } from '../api-test.config'


export async function createToken(email: string, password: string) {

    const context = await request.newContext()
    const logger = new APILogger()
    const api = new RequestHandler(context, config.testUrl, logger)
    try {
        const tokenResponse = await api
            .path('/users/login')
            .body({ "user": { "email": config.email, "password": config.password } })
            .postRequest(200)
        return 'Token ' + tokenResponse.user.token

    } catch (error:any) {
        Error.captureStackTrace(error, createToken)
        throw error
    } finally {
        await context.dispose()
    }

}