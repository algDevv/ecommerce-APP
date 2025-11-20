import "dotenv"
import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { prisma } from "./setup";
import { app } from "../src/app.ts";
import { vi } from "vitest";

vi.mock("../src/middlewares/acces-control-middleware.ts", () => ({
  checkRoleAndSetUser: () => (req, res, next) => {
    req.userId = req.headers["x-user-id"]; // on récupère l'id injecté manuellement
    next();
  }
}));

describe("cart", () => {
  let user: any;
  let product: any;

  beforeEach(async () => {

    await prisma.user.deleteMany({});
    await prisma.product.deleteMany({});

    user = await prisma.user.create({
      data: {
        email: "test@example.com",
        password: "hashedpassword",
        role: "USER",
        firstname: "Test",
        lastname: "Test",
      },
    });

    product = await prisma.product.create({
      data: {
        name: "Test Product",
        price: 100,
        slug: "test-product",
      },
    });

  });

  it("should add item to cart if not already present", async () => {
    const res = await request(app)
      .post(`/api/v1/cart/${product.id}`)
      .set("x-user-id", user.id)

    expect(res.body.itemToCart).toBeDefined();
    expect(res.body.itemToCart.qty).toBe(1);
    expect(res.body.itemToCart.product_id).toBe(product.id);
    expect(res.body.itemToCart.user_id).toBe(user.id);


    const cartItemInDb = await prisma.cartItem.findFirst();
    expect(cartItemInDb).not.toBeNull();
  });



});