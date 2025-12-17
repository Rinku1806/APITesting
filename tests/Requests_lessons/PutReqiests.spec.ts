import { test, expect } from '@playwright/test';

test("Login & Create Update and Delete Article", async ({ request }) => {

    // Login to the system by POST request
    const tokenResponse =
        await request.post("https://conduit-api.bondaracademy.com/api/users/login", {
            data: {
                "user": {
                    "email": "conuser@playwright.com", "password": "conuser1"
                }
            }
        })

    const tokenResponseJson = await tokenResponse.json()
   // console.log(tokenResponseJson)
    const authToken = 'Token ' + tokenResponseJson.user.token
   // console.log(authToken)

    // Created a new Article by POST request

    const newArticleResponse = await request.post("https://conduit-api.bondaracademy.com/api/articles/",
        {
            headers: { Authorization: authToken },
            data: {
                "article": {
                    "title": "Understanding Put Request via Postman via Automation",
                    "description": "how to perform a post request to server via Postman",
                    "body": "Lets create a new article to demonstrate the post request functionality via Postman which is a very well known tool for interactive API testing",
                    "tagList": ["post, rink, second"]
                }

            }
        })
    const newArticleResponseJson = await newArticleResponse.json()
    expect(newArticleResponse.status()).toEqual(201)
    expect(newArticleResponseJson.article.title).toEqual("Understanding Put Request via Postman via Automation")
    const slug_created = newArticleResponseJson.article.slug
    // Validating the newly created article by GET request

    const articleRespnse = await request.get("https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0",
        {
            headers:{ Authorization: authToken }
        }
    )
    const articleRespnseJson = await articleRespnse.json()    
    expect(articleRespnse.status()).toEqual(200)
    expect(articleRespnseJson.articles[0].title).toEqual("Understanding Put Request via Postman via Automation")

// Updating the existing article by PUT request
    const updateArticleResponse = await request.put(`https://conduit-api.bondaracademy.com/api/articles/${slug_created}`, {
            headers: { Authorization: authToken },
            data: {
                "article": {
                    "title": "Understanding Put Request via Automation",
                    "description": "how to perform a put request to server via Postman",
                    "body": "Lets create a new article to demonstrate the post request functionality via Postman which is a very well known tool for interactive API testing",
                    "tagList": ["put, rink, second"]
                }

            }
        })
    expect(updateArticleResponse.status()).toEqual(200)
    const updateArticleResponseJson = await updateArticleResponse.json()
    const updatedslug = await updateArticleResponseJson.article.slug
// Validating the article update by GET request
    const updatedarticleRespnse = await request.get("https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0",
        {
            headers:{ Authorization: authToken }
        }
    )
   const updatedarticleRespnseJson = await updatedarticleRespnse.json()    
    expect(updatedarticleRespnse.status()).toEqual(200)
    expect(updatedarticleRespnseJson.articles[0].title).toEqual("Understanding Put Request via Automation")

// Finally deleting the article by Delete request
    const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${updatedslug}`, {
        headers : {Authorization : authToken}
    })

    expect(deleteArticleResponse.status()).toEqual(204)
})