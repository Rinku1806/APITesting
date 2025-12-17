import { test } from '../../utils/fixture'
import {expect} from '../../utils/custom-expect'
import{getNewRandomArticle} from '../../utils/data-generator';




let authToken: string =""


//test.beforeAll('Get token', async ({ api,config }) => {
   
   // authToken = await createToken(config.email, config.password)
//})

/*test('loggers testing' , ()=>{
const logger =  new APILogger()
logger.logRequest('POST', 'https://dummy-data.com',{Authorization : 'token'},{foo:'bar'})
logger.logResponse(200,{foo:'bar'})
const logs =  logger.getRecentLogs()
console.log(logs)
})*/


test("@smoke - The first test", async ({ api }) => {

    const response = await api
        .path('/articles')
        .params({ limit: 10, offset: 0, foo: 'bar' }).clearAuth().getRequest(200)    
    console.log(response)
    await expect(response).shouldMatchSchema('articles','GET_articles')
    expect(response.articlesCount).not.shouldEqual(18)
    expect(response.articles.length).shouldBeLessThanOrEqual(10)
    const response2 = await api.path('/tags').getRequest(200)
    await expect(response2).shouldMatchSchema('tags','GET_tags')
    expect(response2.tags[0]).shouldEqual("Test")
    expect(response2.tags.length).shouldBeLessThanOrEqual(10)

})



test("@smoke Get Test Tags", async ({ api }) => {
    const response = await api.path('/tags').getRequest(200)
    await expect(response).shouldMatchSchema('tags','GET_tags')
  //  await validateSchema('tags', 'GET_tags', response)
    expect(response.tags[0]).shouldEqual("Test")
    expect(response.tags.length).toBeLessThanOrEqual(10)

})

test('@smoke Create and Delete Articles', async ({ api }) => {
        //const articleTitle = faker.lorem.sentence(10)
        //console.log(articleTitle)
        //const forparallelruns = JSON.parse(JSON.stringify(articleRequestPayLoad))
        //forparallelruns.article.title = articleTitle // incase of change of properties over ride here
        const articleRequest = getNewRandomArticle()
        const newArticleResponseJson = await api.path("/articles")
        .headers({ Authorization: authToken })
        .body(articleRequest)
        .postRequest(201)
        await expect(newArticleResponseJson).shouldMatchSchema('articles','POST_articles')
        expect(newArticleResponseJson.article.title).shouldEqual(articleRequest.article.title)
        const slug_created = newArticleResponseJson.article.slug

        const articleRespnseJson = await api.path('/articles').params({ limit: 10, offset: 0 }).getRequest(200)
        await expect(articleRespnseJson).shouldMatchSchema('articles','GET_articles')
        expect(articleRespnseJson.articles[0].title).shouldEqual(articleRequest.article.title)


       const deleteArticleResponse = await api.path('/articles/' + slug_created).deleteRequest(204)

        const articleRespnseAfterDelete = await api.path('/articles').params({ limit: 10, offset: 0 }).getRequest(200)
        await expect(articleRespnseAfterDelete).shouldMatchSchema('articles','GET_articles')
        expect(articleRespnseAfterDelete.articles[0].title).not.shouldEqual(articleRequest.article.title)


    })


    test('@smoke Create Update and Delete Articles', async ({ api }) => {
        const newArticleResponseJson = await api.path("/articles").body({
            "article": {
                "title": "Understanding Post Request via Postman via Automation4",
                "description": "how to perform a post request to server via Postman",
                "body": "Lets create a new article to demonstrate the post request functionality via Postman which is a very well known tool for interactive API testing",
                "tagList": ["post, rink, second"]
            }

        }).postRequest(201)
        await expect(newArticleResponseJson).shouldMatchSchema('articles','POST_articles')
        expect(newArticleResponseJson.article.title).shouldEqual("Understanding Post Request via Postman via Automation4")
        const slug_created = newArticleResponseJson.article.slug

        const articleRespnseJson = await api.path('/articles').params({ limit: 10, offset: 0 }).getRequest(200)
        await expect(articleRespnseJson).shouldMatchSchema('articles','GET_articles')
        expect(articleRespnseJson.articles[0].title).shouldEqual("Understanding Post Request via Postman via Automation4")

        const updateArticleResponseJson = await api.path(`/articles/${slug_created}`).body({
            "article": {
                "title": "Understanding Put Request via Postman via Automation4",
                "description": "how to perform a post request to server via Postman",
                "body": "Lets create a new article to demonstrate the put request functionality via Postman which is a very well known tool for interactive API testing",
                "tagList": ["put, rink, updatedsecond"]
            }

        }).putRequest(200)
        await expect(updateArticleResponseJson).shouldMatchSchema('articles','PUT_articles')
        const newSlugId = updateArticleResponseJson.article.slug
        const updatedRespnseJson = await api.path('/articles').params({ limit: 10, offset: 0 }).getRequest(200)
        await expect(updatedRespnseJson).shouldMatchSchema('articles','GET_articles')
        expect(updatedRespnseJson.articles[0].title).shouldEqual("Understanding Put Request via Postman via Automation4")
       

        const deleteArticleResponse = await api.path('/articles/' + newSlugId).deleteRequest(204)

        const articleRespnseAfterDelete = await api.path('/articles').params({ limit: 10, offset: 0 }).getRequest(200)
        expect(articleRespnseAfterDelete.articles[0].title).not.shouldEqual("Understanding Put Request via Postman via Automation4")


    })






