import express from "express";
const route = express.Router();
import { generateShortUrl , redirectUrl } from "../controller/url-shortner.js";
import urlModel from "../model/model.js";

route.post("/" , generateShortUrl);
route.get("/:id" , redirectUrl);

export default route;