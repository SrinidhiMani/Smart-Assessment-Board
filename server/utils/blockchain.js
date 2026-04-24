const crypto = require("crypto");

const chain = [];

function createBlock(payload) {
  const previousHash = chain.length ? chain[chain.length - 1].hash : "GENESIS";
  const timestamp = new Date().toISOString();
  const hash = crypto
    .createHash("sha256")
    .update(`${previousHash}:${timestamp}:${JSON.stringify(payload)}`)
    .digest("hex");

  const block = {
    index: chain.length + 1,
    timestamp,
    previousHash,
    payload,
    hash,
  };

  chain.push(block);
  return block;
}

function getChain() {
  return chain;
}

module.exports = {
  createBlock,
  getChain,
};

