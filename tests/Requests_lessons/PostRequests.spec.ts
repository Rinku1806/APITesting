import { test, expect } from '@playwright/test';

test("Login & Create Article", async ({ request }) => {
    const tokenResponse =
        await request.post("https://conduit-api.bondaracademy.com/api/users/login", {
            data: {
                "user": {
                    "email": "conuser@playwright.com", "password": "conuser1"
                }
            }
        })

    const tokenResponseJson = await tokenResponse.json()
    //console.log(tokenResponseJson)
    const authToken = 'Token ' + tokenResponseJson.user.token
    //console.log(authToken)

    // Create an Article    

    const newArticleResponse = await request.post("https://conduit-api.bondaracademy.com/api/articles/",
        {
            headers: { Authorization: authToken },
            data: {
                "article": {
                    "title": "Understanding Post Request via Postman via Automation1",
                    "description": "how to perform a post request to server via Postman",
                    "body": "Lets create a new article to demonstrate the post request functionality via Postman which is a very well known tool for interactive API testing",
                    "tagList": ["post, rink, second"]
                }

            }
        })
    const newArticleResponseJson = await newArticleResponse.json()
    expect(newArticleResponse.status()).toEqual(201)
    expect(newArticleResponseJson.article.title).toEqual("Understanding Post Request via Postman via Automation1")
    const slug_created = newArticleResponseJson.article.slug
    const articleRespnse = await request.get("https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0",
        {
            headers:{ Authorization: authToken }
        }
    )
    const articleRespnseJson = await articleRespnse.json()    
    expect(articleRespnse.status()).toEqual(200)
    expect(articleRespnseJson.articles[0].title).toEqual("Understanding Post Request via Postman via Automation1")


    const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slug_created}`, {
        headers : {Authorization : authToken}
    })

    expect(deleteArticleResponse.status()).toEqual(204)
})