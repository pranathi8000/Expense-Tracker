const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");
const auth = require("../middleware/auth");

// GET all transactions for user
router.get("/", auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).sort({ date: -1 });
    res.json(transactions);
  } catch(err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ADD new transaction
router.post("/add", auth, async (req, res) => {
  const { title, amount, type, category, date } = req.body;
  try {
    const txn = await Transaction.create({ title, amount, type, category, date, user: req.user.id });
    res.json(txn);
  } catch(err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// UPDATE transaction
router.put("/:id", auth, async (req, res) => {
  try {
    const txn = await Transaction.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    res.json(txn);
  } catch(err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// DELETE transaction
router.delete("/:id", auth, async (req, res) => {
  try {
    await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ msg: "Transaction deleted" });
  } catch(err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;