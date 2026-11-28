// E2E build and server preload. No outbound network is needed for the suite.
// Defense in depth for Node APIs; not an OS/network-namespace security sandbox.
'use strict';
const deny = () => { throw new Error('E2E server outbound network is disabled'); };
globalThis.fetch = async () => deny();
for (const name of ['node:http', 'node:https']) {
  const api = require(name);
  api.request = deny;
  api.get = deny;
}
const net = require('node:net');
net.connect = deny;
net.createConnection = deny;
net.Socket.prototype.connect = deny;
require('node:tls').connect = deny;
require('node:dgram').createSocket = deny;
require('node:module').syncBuiltinESMExports();
