import { test } from '../../utils/fixture'
import {expect} from '../../utils/custom-expect'
import{getNewRandomArticle} from '../../utils/data-generator';

test('HAR Flow - Articles Discovery and Article Creation with Comments', async ({ api }) => {
    // Step 1: Get articles list
    const articlesListResponse = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .getRequest(200)
    await expect(articlesListResponse).shouldMatchSchema('articles', 'GET_articles')
    expect(articlesListResponse.articles.length).shouldBeLessThanOrEqual(10)
    expect(articlesListResponse.articlesCount).toBeGreaterThan(0)

    // Step 2: Get tags list
    const tagsResponse = await api
        .path('/tags')
        .getRequest(200)
    await expect(tagsResponse).shouldMatchSchema('tags', 'GET_tags')
    expect(tagsResponse.tags.length).toBeGreaterThan(0)

    // Step 3: Get articles again (simulating browsing)
    const articlesListResponse2 = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .getRequest(200)
    await expect(articlesListResponse2).shouldMatchSchema('articles', 'GET_articles')

    // Step 4: Get tags again
    const tagsResponse2 = await api
        .path('/tags')
        .getRequest(200)
    await expect(tagsResponse2).shouldMatchSchema('tags', 'GET_tags')

    // Step 5: Create a new article
    const articleRequest = getNewRandomArticle()
    const createArticleResponse = await api
        .path('/articles')
        .body(articleRequest)
        .postRequest(201)
    await expect(createArticleResponse).shouldMatchSchema('articles', 'POST_articles')
    expect(createArticleResponse.article.title).shouldEqual(articleRequest.article.title)
    const createdArticleSlug = createArticleResponse.article.slug

    // Step 6: Get the created article by slug
    const getArticleResponse = await api
        .path(`/articles/${createdArticleSlug}`)
        .getRequest(200)
    await expect(getArticleResponse).shouldMatchSchema('articles', 'POST_articles')
    expect(getArticleResponse.article.slug).shouldEqual(createdArticleSlug)
    expect(getArticleResponse.article.title).shouldEqual(articleRequest.article.title)

    // Step 7: Get article comments
    const commentsResponse = await api
        .path(`/articles/${createdArticleSlug}/comments`)
        .getRequest(200)
    expect(commentsResponse.comments).toBeDefined()
    expect(Array.isArray(commentsResponse.comments)).toBe(true)

    // Step 8: Create a comment on the article
    const commentRequest = {
        comment: {
            body: 'This is a test comment on the article'
        }
    }
    const createCommentResponse = await api
        .path(`/articles/${createdArticleSlug}/comments`)
        .body(commentRequest)
        .postRequest(200)
    expect(createCommentResponse.comment).toBeDefined()
    expect(createCommentResponse.comment.body).shouldEqual(commentRequest.comment.body)
    expect(createCommentResponse.comment.author).toBeDefined()
})
