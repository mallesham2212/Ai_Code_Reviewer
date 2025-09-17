const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const { getReview } = require("../controllers/ai.controller");
const Router = express.Router();

Router.post("/viewreview", getReview);

module.exports = { Router };
