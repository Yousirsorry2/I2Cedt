import Item from "../models/itemModel.js";

/** @type {import("express").RequestHandler} */
export const createItem = async (req, res) => {
  try {
    const newItem = new Item(req.body);

    await newItem.save();

    res.status(200).json({ message: "OK" });
  } catch (err) {
    if (err.name === "ValidationError" || err.name === "CastError") {
      res.status(400).json({ error: "Bad Request" });
    } else {
      res.status(500).json({ error: "Internal server error." });
    }
  }
};

/** @type {import("express").RequestHandler} */
export const getItems = async (req, res) => {
  try {
    const items = await Item.find();

    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ error: "Internal server error." });
  }
};

/** @type {import("express").RequestHandler} */
export const filterItems = async (req, res) => {
  try {
    const { name, minPrice, maxPrice } = req.query;

    const query = {};

    // Filter ตามชื่อ
    if (name && name !== "-- ทั้งหมด --") {
      query.name = name;
    }

    // Filter ราคาต่ำสุด
    if (minPrice !== undefined && minPrice !== "") {
      query.price = {
        ...query.price,
        $gte: Number(minPrice),
      };
    }

    // Filter ราคาสูงสุด
    if (maxPrice !== undefined && maxPrice !== "") {
      query.price = {
        ...query.price,
        $lte: Number(maxPrice),
      };
    }

    // ใช้ Mongoose query โดยตรง
    const items = await Item.find(query);

    res.status(200).json(items);
  } catch (err) {
    res.status(400).json({ error: "Bad Request" });
  }
};

/** @type {import("express").RequestHandler} */
export const editItem = async (req, res) => {
  try {
    const updated = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,
    );

    if (updated) {
      res.status(200).json({ message: "OK" });
    } else {
      res.status(404).json({ error: "Not Found" });
    }
  } catch (err) {
    if (err.name === "CastError") {
      res.status(400).json({ error: "Bad Request" });
    } else {
      res.status(500).json({ error: "Internal server error." });
    }
  }
};

/** @type {import("express").RequestHandler} */
export const deleteItem = async (req, res) => {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id);

    if (deleted) {
      res.status(200).json({ message: "OK" });
    } else {
      res.status(404).json({ error: "Not Found" });
    }
  } catch (err) {
    if (err.name === "CastError") {
      res.status(400).json({ error: "Bad Request" });
    } else {
      res.status(500).json({ error: "Internal server error." });
    }
  }
};