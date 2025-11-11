const request = require("supertest");
const { expect } = require("chai");
const app = require("../src/app");

describe("PUT /accounts/:id", () => {
  it("should update an existing account", async () => {
    
    const createRes = await request(app)
      .post("/accounts")
      .send({ username: "Donald Trump", password: "dt@us.a" });
    const accountId = createRes.body.id || createRes.body._id;

    const res = await request(app)
      .put(`/accounts/${accountId}`)
      .send({ username: "updateduser", password: "newpass" });
    expect(res.status).to.be.oneOf([200, 204]);
    if (res.body && res.body.username) {
      expect(res.body.username).to.equal("updateduser");
    }
  });

  it("should return 404 for non-existing account", async () => {
    const res = await request(app)
      .put("/accounts/invalidid123")
      .send({ username: "noone" });
    expect(res.status).to.equal(404);
  });
});