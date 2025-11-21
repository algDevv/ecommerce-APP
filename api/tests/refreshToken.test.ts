import "dotenv"
import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { prisma } from "./setup";
import { app } from "../src/app.ts";

describe("refreshToken", () => {
  let user: any;
  let refreshToken: string;

  beforeEach(async () => {

    // Vider les tables pour éviter les conflits
    await prisma.refreshToken.deleteMany({});
    await prisma.user.deleteMany({});

    // créer un utilisateur
    user = await prisma.user.create({
      data: {
        email: "test@example.com",
        password: "hashedpassword",
        role: "USER",
        firstname: "Test",
        lastname: "Test",
      },
    });

    // créer un refresh token lié à cet utilisateur
    refreshToken = "validtoken";
    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        expiresAt: new Date(Date.now() + 1000 * 60 * 60), // expire dans 1h
        user: { connect: { id: user.id } },
      },
    });
  });

  it("should refresh token successfully", async () => {
    const res = await request(app)
      .post("/api/v1/auth/refresh-token")
      .send({ token: refreshToken });

    expect(res.status).toBe(200);
    expect(res.body.accessToken).toBeDefined();
    expect(res.body.refreshToken).toBeDefined();
  });

  it("should fail with expired token", async () => {
    await prisma.refreshToken.update({
      where: { token: refreshToken },
      data: { expiresAt: new Date(Date.now() - 1000) }, // expire le token
    });

    const res = await request(app)
      .post("/api/v1/auth/refresh-token")
      .send({ token: refreshToken });

    expect(res.status).toBe(401);
  });

  it("should fail with invalid token", async () => {
    const res = await request(app)
      .post("/api/v1/auth/refresh-token")
      .send({ token: "wrongtoken" });

    expect(res.status).toBe(401);
  });
});
