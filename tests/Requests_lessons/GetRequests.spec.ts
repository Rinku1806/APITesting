import { test, expect } from '@playwright/test';

/*test.beforeAll('run before all', async ({ }) => {
    console.log("This is executed before all tests")
})

test.afterAll('run after all', async ({ }) => {
    console.log("This is executed after all tests")
})

test.beforeEach('run before all', async ({ }) => {
    console.log("This is executed before EACH test")
})

test.afterEach('run after all', async ({ }) => {
    console.log("This is executed after EACH test")
})*/

test('GET request for tags', async ({ request }) => {

    const response = await request.get("https://conduit-api.bondaracademy.com/api/tags")
    const resonseJson = await response.json()
    expect(response.status()).toEqual(200)
    expect(resonseJson.tags[0]).toEqual("Test")
    expect(resonseJson.tags.length).toBeLessThanOrEqual(10)    
    console.log(resonseJson)
});


test("GET list of all the Articles", async ({ request }) => {

    const articleRespnse = await request.get("https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0")
    const articleRespnseJson = await articleRespnse.json()
    expect(articleRespnse.status()).toEqual(200)
    expect(articleRespnseJson.articlesCount).toEqual(10)
    expect(articleRespnseJson.articles.length).toBeLessThanOrEqual(10)
    //console.log(articleRespnseJson)

})
