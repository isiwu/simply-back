import { PrismaClient } from "../../generated/prisma";

export default class UserController {
  private prisma;

  constructor() {
    this.prisma = new PrismaClient()
  }
}