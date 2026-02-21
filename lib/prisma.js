// import { PrismaClient } from "@prisma/client";

import { PrismaClient } from "./generated/prisma/client"

export const prisma = globalThis.prisma || new PrismaClient()
export const db = prisma

if(process.env.NODE_ENV!=="production"){
    globalThis.prisma=prisma
}