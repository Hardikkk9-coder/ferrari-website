const fs = require('fs');
const buf = fs.readFileSync('assets/f1_car.glb');
const chunkLength = buf.readUInt32LE(12);
const jsonBuf = buf.slice(20, 20 + chunkLength);
const json = JSON.parse(jsonBuf.toString('utf8'));
const matchingNodes = json.nodes
    .map((n, i) => ({ id: i, name: n.name }))
    .filter(n => n.name && n.name.toLowerCase().match(/wheel|tire|tyre|rim/));
console.log(matchingNodes);
