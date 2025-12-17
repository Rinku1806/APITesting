import dotenv from 'dotenv'
import path from 'path'
dotenv.config({ path: path.resolve(__dirname, '.env') });

const processEnv = process.env.TEST_ENV
const env = processEnv || 'qa'

// to set the env on visual studio terminal command :  $env:TEST_ENV="qa"

console.log(`Test environment is : ${env}`)

//by default it will use the things defined in config
const config = {
    testUrl: 'https://conduit-api.bondaracademy.com/api/dev',
    email: "conuser@playwright.com@dev",
    password: "conuser1@dev"

}
//otherwise based on the env value - reassigning to config values
if (env === 'qa') {
    config.testUrl = 'https://conduit-api.bondaracademy.com/api'
    // if don't want to use as string then apply this if condition

    if (!process.env.QA_EMAIL || !process.env.QA_PASSWORD) {
        throw Error(`Missing required environment variables`)
    }

    config.email = process.env.QA_EMAIL,
    config.password = process.env.QA_PASSWORD as string

}
if (env === 'prod') {
    config.testUrl = 'https://conduit-api.bondaracademy.com/api/prod',
        config.email = "conuser@playwright.com@prod",
        config.password = "conuser1@prod"

}

export { config }