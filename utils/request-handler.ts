import { APIRequestContext } from "@playwright/test"
import { expect, test } from "@playwright/test"
import { APILogger } from "./logger"

export class RequestHandler {

    private request: APIRequestContext
    private baseUrl: string = undefined
    private defaultBaseUrl: string
    private apiPath: string = ''
    private queryParams: object = {}
    private apiHeaders: Record<string, string>
    private apiBody: object = {}
    private logger: APILogger
    private defaultAuthToken: string
    private clearAuthFlag: boolean

    constructor(request: APIRequestContext, apiBaseUrl: string, logger: APILogger, authToken: string = '') {
        this.request = request
        this.defaultBaseUrl = apiBaseUrl
        this.logger = logger
        this.defaultAuthToken = authToken
    }


    clearAuth() {
        this.clearAuthFlag = true
        return this
    }

    url(url: string) {
        this.baseUrl = url;
        return this
    }

    path(path: string) {
        this.apiPath = path;
        return this

    }

    params(params: object) {
        this.queryParams = params;
        return this
    }

    headers(headers: Record<string, string>) {
        this.apiHeaders = headers;
        return this
    }

    body(body: object) {
        this.apiBody = body;
        return this
    }

    async getRequest(statusCode: number) {
        let responseJson: any
        const url = this.getUrl()
        await test.step(`GET request to : ${url}`, async () => {
            this.logger.logRequest('GET', url, this.getHeaders(), this.apiBody)
            const response = await this.request.get(url, { headers: this.getHeaders() })
            this.cleanUpFields()
            const actualStatusCode = response.status()
            responseJson = await response.json()
            this.logger.logResponse(actualStatusCode, responseJson)
            //expect(actualStatusCode).toEqual(statusCode)
            this.statusCodeValidator(actualStatusCode, statusCode, this.getRequest)
        })
        return responseJson
    }

    async postRequest(statusCode: number) {
let responseJson : any
        const url = this.getUrl()
        await test.step(`GET request to : ${url}`, async () => {
        this.logger.logRequest('POST', url, this.getHeaders(), this.apiBody)
        const response = await this.request.post(url, { headers: this.getHeaders(), data: this.apiBody })
        this.cleanUpFields()
        const actualStatusCode = response.status()
        responseJson = await response.json()
        this.logger.logResponse(actualStatusCode, responseJson)
        this.statusCodeValidator(actualStatusCode, statusCode, this.postRequest)
        //expect(actualStatusCode).toEqual(statusCode)
        })

        return responseJson
    }

    async putRequest(statusCode: number) {
let responseJson : any
        const url = this.getUrl()
         await test.step(`GET request to : ${url}`, async () => {
        this.logger.logRequest('PUT', url, this.getHeaders(), this.apiBody)
        const response = await this.request.put(url, { headers: this.getHeaders(), data: this.apiBody })
        this.cleanUpFields()
        const actualStatusCode = response.status()
        responseJson = await response.json()
        this.logger.logResponse(actualStatusCode, responseJson)
        this.statusCodeValidator(actualStatusCode, statusCode, this.putRequest)
        // expect(actualStatusCode).toEqual(statusCode)
         })
        return responseJson
    }

    async deleteRequest(statusCode: number) {

        const url = this.getUrl()
         await test.step(`GET request to : ${url}`, async () => {
        this.logger.logRequest('DELETE', url, this.getHeaders())
        const response = await this.request.delete(url, { headers: this.getHeaders() })
        this.cleanUpFields()
        const actualStatusCode = response.status()
        this.logger.logResponse(actualStatusCode)
        this.statusCodeValidator(actualStatusCode, statusCode, this.deleteRequest)
        //expect(actualStatusCode).toEqual(statusCode)
         })
    }

    private getUrl() {
        const raw = `${this.baseUrl ?? this.defaultBaseUrl}${this.apiPath}`
        const url = new URL(raw)
        for (const [key, value] of Object.entries(this.queryParams)) {
            url.searchParams.append(key, value)
        }
        return url.toString()
    }

    private statusCodeValidator(actual: number, expected: number, callingMethod: Function) {

        if (actual != expected) {
            const logs = this.logger.getRecentLogs()
            const error = new Error(`Expected status ${expected} but got ${actual}\n\nRecent API Activity: \n${logs}`)
            Error.captureStackTrace(error, callingMethod)
            throw error

        }
    }

    private getHeaders() {
        if (!this.apiHeaders) {
            this.apiHeaders = {};
        }
        if (!this.clearAuthFlag) {
            this.apiHeaders["Authorization"] = this.apiHeaders["Authorization"] || this.defaultAuthToken
        }
        return this.apiHeaders
    }

    private cleanUpFields() {
        this.apiBody = {}
        this.apiHeaders = {}
        this.apiPath = ''
        this.queryParams = {}
        this.baseUrl = undefined
        this.clearAuthFlag = false


    }



}