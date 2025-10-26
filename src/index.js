'use strict'

const server = require('./server')
const config = require('config')
const { handleMessage } = require('utils').log

const filePath = 'api:media:src:index'

const main = async () => {
  await server.listen(config.media.port)
  handleMessage(`[Media Server] running in port ${config.media.port}`, filePath)
}

main()
