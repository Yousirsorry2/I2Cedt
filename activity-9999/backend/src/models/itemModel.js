import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  item: {
    type: String,
    required: true,
  },

  name: {
    type: String,
    required: true,
  },

  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Member",
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },
});

const Item = mongoose.model("Item", itemSchema);

export default Item;