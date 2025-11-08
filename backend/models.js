const mongoose = require('mongoose');

const EmiPlanSchema = new mongoose.Schema({
  monthly_payment: { type: Number, required: true },
  tenure_months: { type: Number, required: true },
  interest_rate: { type: Number, required: true },
  cashback: { type: Number, default: 0 },
});

const VariantSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., '256GB, Silver'
  mrp: { type: Number, required: true },
  price: { type: Number, required: true },
  image_url: { type: String, required: true },
  emi_plans: [EmiPlanSchema],
});

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  variants: [VariantSchema],
});

const Product = mongoose.model('Product', ProductSchema);

module.exports = { Product };
