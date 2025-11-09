import type { Request, Response } from "express";
import { respondWithJSON } from "./json.js";
import { BadRequestError } from "./errors.js";

export async function handlerValidate(req: Request, res: Response) {
    type parameters = {
        body: string;
    };

    const params: parameters = req.body;

    const maxChirpLength = 140;
    if (params.body.length > maxChirpLength) {
        throw new BadRequestError(
        `Chirp is too long. Max length is ${maxChirpLength}`,
        );
    }
    
    let cleaned = [];
    for (let word of params.body.split(" ")) {
        const low = word.toLowerCase()
        if ( low === "kerfuffle" || low === "sharbert" || low === "fornax") {
            cleaned.push("****")
            continue
        }
        cleaned.push(word);
    }
    
    let result = cleaned.join(" ")
    respondWithJSON(res, 200, {
        cleanedBody: result,
    });
}
