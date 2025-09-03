import mongoose from "mongoose";

const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,  // fixed
  },
  price: {
    type: Number,
    required: true,  // fixed
  },
  taste: {           // fixed spelling
    type: String,
    enum: ["spicy", "sweet", "sour", "crispy"], // fixed enum
    required: true,
  },
  drink: {
    type: Boolean,
    default: false,
  },
  ingredients: {     // fixed spelling + default
    type: [String],
    default: [],
  },
  num_sales: {
    type: Number,
    default: 0,
  },
});

const Menu = mongoose.model("Menu", menuItemSchema);
export default Menu;
