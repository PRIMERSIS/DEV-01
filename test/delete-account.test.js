const request = require("supertest");
const { expect } = require("chai");
const app = require("../src/app");

describe("DELETE /accounts/:id", () => {
  it("should delete an existing account", async () => {
    const createRes = await request(app)
      .post("/accounts")
      .send({ username: "deleteuser", password: "deletepass" });
    const accountId = createRes.body.id || createRes.body._id;

    const res = await request(app)
      .delete(`/accounts/${accountId}`);
    expect(res.status).to.be.oneOf([200, 204]);
  });

  it("should return 404 for non-existing account", async () => {
    const res = await request(app)
      .delete("/accounts/invalidid123");
    expect(res.status).to.equal(404);
  });
});