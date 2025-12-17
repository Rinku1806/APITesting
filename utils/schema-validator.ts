import * as fsp from 'fs/promises';
import * as path from 'path';
import Ajv from 'ajv'
import { createSchema } from 'genson-js/dist';
import addFormats from "ajv-formats"

const SCHEMA_BASE_PATH = './response-schemas'
const ajv = new Ajv({ allErrors: true })  // all errors true means it will continue to validate till end even after seeing the first or multiple errors
addFormats(ajv)


export async function validateSchema(dirName: string, fileName: string, responseBody: object, createSchemaFlag :boolean) {
    const schemaPath = path.join(SCHEMA_BASE_PATH, dirName, `${fileName}_schema.json`)

    if(createSchemaFlag){
        await generateNewSchema(responseBody, schemaPath)
    }

    console.log(schemaPath)
    const schema = await loadSchema(schemaPath)
    const validate = ajv.compile(schema)
    const valid = validate(responseBody)
    if (!valid) {
        const eMessage = `Schema Validation for ${fileName} failed:\n`+
                         `${JSON.stringify(validate.errors, null, 4)}\n\n`+
                         `Actual response body: \n`+ 
                         `${JSON.stringify(responseBody, null,4)}`                 
        
       throw new Error(eMessage)
                
        
    //console.log(validate.errors)
    //console.log(schemaPath)
   //console.log(schema)
}}

async function loadSchema(schemaPath: string) {
    try {
        const schemaContent = await fsp.readFile(schemaPath, 'utf-8')
        return JSON.parse(schemaContent)
    } catch (error: any) {
        throw new Error(`Failed to read the schema file : ${error.message} `)
    }

}

async function generateNewSchema(responseBody : object, schemaPath: string) {
     try {
            const generatedSchema = createSchema(responseBody)
           await fsp.mkdir(path.dirname(schemaPath),{recursive:true} )
            await fsp.writeFile(schemaPath, JSON.stringify(generatedSchema,null,4))

        } catch (error) {
            const eMessage = `Failed to cretae schema file : ${error.message}`
            throw new Error(eMessage)
        }
    
}
