import { faker } from '@faker-js/faker'
import articleRequestPayLoad from '../request-objects/POST-article.json'



export function getNewRandomArticle() {
    //const articleRequest = JSON.parse(JSON.stringify(articleRequestPayLoad)) OR
    const articleRequest = structuredClone(articleRequestPayLoad)
    articleRequest.article.title = faker.lorem.sentence(10)
    articleRequest.article.description = faker.lorem.sentence(10)
    articleRequest.article.body = faker.lorem.paragraph(8)
    articleRequest.article.tagList = [faker.lorem.word(5), faker.lorem.word(6), faker.lorem.word(7)]
    return articleRequest

}
































































