'use strict'

const express = require('express')
const cors = require('cors')
const path = require('path')

const server = express()

server.use(express.static(path.resolve(__dirname, '../uploads')))

const corsOpts = {
  origin: '*',

  methods: ['GET', 'POST'],

  allowedHeaders: ['Content-Type']
}

server.use(cors(corsOpts))

module.exports = server
