async function createAccountPreReq() {
  
  const userId = bru.interpolate("{{$randomUUID}}");

  req.setHeader("X-User-Id", userId)

  const response = await bru.sendRequest({
    method: 'POST',
    url: bru.interpolate(`http://{{host}}:{{port}}/payments/accounts`),
    headers: {
      "X-User-Id": userId
    }
  });

  console.log(response.data);

  expect(response.status).to.equal(201);
  expect(response.data.user_id).to.equal(userId);
  
}

function getAccountSchemaValidationTest() {
  
  return expect(res.getBody()).to.have.jsonSchema({
    type: "object",
    required: ["user_id", "balance", "created_at", "id", "version"],
    properties: {
      user_id: { type: "string" },
      balance: { type: "number" },
      created_at: { type: "string", format: "date-time" },
      id: { type: "string", format: "uuid" },
      version: { type: "number" }
    }
  });

}

function getXUserIdValidation() {
  return expect(req.getHeader("X-User-Id")).to.equal(res.body.user_id);
}

function getBalanceValidation() {
  
  return expect(res.getBody()).to.have.jsonSchema({
    type: "object",
    required: ["balance"],
    properties: {
      balance: { type: "number" }
    }
  });
  
}

module.exports = {
  createAccountPreReq,
  getAccountSchemaValidationTest,
  getXUserIdValidation,
  getBalanceValidation
}