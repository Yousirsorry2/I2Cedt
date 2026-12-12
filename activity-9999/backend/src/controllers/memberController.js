import Member from "../models/memberModel.js";
import Item from "../models/itemModel.js";

/** @type {import("express").RequestHandler} */
export const createMember = async (req, res) => {
  try {
    const newMember = new Member(req.body);
    await newMember.save();

    res.status(200).json({ message: "OK" });
  } catch (err) {
    if (err.name === "ValidationError") {
      res.status(400).json({ error: "Bad Request" });
    } else {
      res.status(500).json({ error: "Internal server error." });
    }
  }
};

/** @type {import("express").RequestHandler} */
export const getMembers = async (req, res) => {
  try {
    const members = await Member.find();

    res.status(200).json(members);
  } catch (err) {
    res.status(500).json({ error: "Internal server error." });
  }
};

/** @type {import("express").RequestHandler} */
export const deleteMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);

    if (!member) {
      res.status(404).json({ error: "Not Found" });
      return;
    }

    // ลบเฉพาะ Item ของสมาชิกคนนี้
    await Item.deleteMany({
      memberId: member._id,
    });

    res.status(200).json({ message: "OK" });
  } catch (err) {
    if (err.name === "CastError") {
      res.status(400).json({ error: "Bad Request" });
    } else {
      res.status(500).json({ error: "Internal server error." });
    }
  }
};