import { desc, eq } from "drizzle-orm";
import { db } from "../db_index.js";
import { NewChirp, chirps } from "../schema.js";


export async function createChirp(chirp: NewChirp) {
    const [result] = await db
        .insert(chirps)
        .values(chirp)
        .onConflictDoNothing()
        .returning();
    console.log("createChirp result:", result);
    return result;
}

export async function getChirps() {
    const result = await db
    .select()
    .from(chirps);
    return result;
}

export async function getChirp(id: string) {
    const [result] = await db
    .select()
    .from(chirps)
    .where(eq(chirps.id, id));
    return result;
}

export async function deleteChirp(id: string) {
    const rows = await db
    .delete(chirps)
    .where(eq(chirps.id, id))
    .returning();
    return rows.length > 0;
}

export async function getChirpsForAuthor(id: string) {
    const result = await db
    .select()
    .from(chirps)
    .where(eq(chirps.userId, id));
    return result;
}
