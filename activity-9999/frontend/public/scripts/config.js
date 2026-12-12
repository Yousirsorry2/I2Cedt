/**
 * @typedef {Object} Item
 * @property {string} _id
 * @property {string} item
 * @property {string} name
 * @property {string} memberId
 * @property {number} price
 */

/** @typedef {Omit<Item, "_id">} ItemPayload */

export const BACKEND_URL = "http://54.145.238.78:3222";

export const MEMBERS = [
  "Boontita Phankul",
  "Pawaris Dechudomphon",
  "Pawee Kittitunyakul",
  "Papangkorn Inhom",
  "Sorawit Sengwan",
];
