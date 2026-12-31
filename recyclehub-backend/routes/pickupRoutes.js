const express = require("express");
const Pickup = require("../models/Pickup");
const User = require("../models/User");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Scrap Rates matching frontend
const SCRAP_RATES = {
  paper: { price: 14, pts: 10 },
  plastic: { price: 12, pts: 12 },
  ewaste: { price: 35, pts: 25 },
  metal: { price: 30, pts: 20 },
  glass: { price: 8, pts: 8 },
};

// @route   POST /api/pickups
// @desc    Customer books a new pickup
router.post("/", protect, authorizeRoles("customer"), async (req, res) => {
  try {
    const { wasteCategory, estimatedWeight, pickupDate, address, city, notes } =
      req.body;

    if (!wasteCategory || !estimatedWeight || !pickupDate || !address || !city) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required pickup details.",
      });
    }

    if (!SCRAP_RATES[wasteCategory]) {
      return res.status(400).json({
        success: false,
        message: "Invalid waste category selected.",
      });
    }

    const rate = SCRAP_RATES[wasteCategory];
    const weight = Number(estimatedWeight);

    const pickup = await Pickup.create({
      customer: req.user._id,
      wasteCategory,
      estimatedWeight: weight,
      pickupDate,
      address,
      city,
      notes: notes || "",
      cashEarned: Math.round(weight * rate.price),
      pointsEarned: Math.round(weight * rate.pts),
    });

    res.status(201).json({
      success: true,
      message: "Pickup scheduled successfully!",
      pickup,
    });
  } catch (error) {
    console.error("Create Pickup Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while booking pickup.",
    });
  }
});

// @route   GET /api/pickups/my
// @desc    Get logged-in customer's own pickups
router.get("/my", protect, authorizeRoles("customer"), async (req, res) => {
  try {
    const pickups = await Pickup.find({ customer: req.user._id })
      .populate("center", "name phone city")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: pickups.length,
      pickups,
    });
  } catch (error) {
    console.error("Get My Pickups Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while fetching pickups.",
    });
  }
});

// @route   GET /api/pickups
// @desc    Center & Admin get all pickups
router.get("/", protect, authorizeRoles("center", "admin"), async (req, res) => {
  try {
    const pickups = await Pickup.find()
      .populate("customer", "name email phone city")
      .populate("center", "name phone city")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: pickups.length,
      pickups,
    });
  } catch (error) {
    console.error("Get All Pickups Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while fetching all pickups.",
    });
  }
});

// @route   PUT /api/pickups/:id/status
// @desc    Center or Admin updates pickup status & awards cash/points on completion
router.put(
  "/:id/status",
  protect,
  authorizeRoles("center", "admin"),
  async (req, res) => {
    try {
      const { status, actualWeight } = req.body;
      const validStatuses = ["accepted", "completed", "cancelled"];

      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid status. Use: accepted, completed, or cancelled.",
        });
      }

      const pickup = await Pickup.findById(req.params.id);
      if (!pickup) {
        return res.status(404).json({
          success: false,
          message: "Pickup request not found.",
        });
      }

      const previousStatus = pickup.status;
      pickup.status = status;

      if (status === "accepted" && !pickup.center) {
        pickup.center = req.user._id;
      }

      if (status === "completed") {
        pickup.center = req.user._id;
        const rate = SCRAP_RATES[pickup.wasteCategory];
        const finalWeight = Number(actualWeight) || pickup.estimatedWeight;

        pickup.actualWeight = finalWeight;
        pickup.cashEarned = Math.round(finalWeight * rate.price);
        pickup.pointsEarned = Math.round(finalWeight * rate.pts);

        // Award cash & ecoPoints only once when marking completed
        if (previousStatus !== "completed") {
          await User.findByIdAndUpdate(pickup.customer, {
            $inc: {
              walletBalance: pickup.cashEarned,
              ecoPoints: pickup.pointsEarned,
            },
          });
        }
      }

      await pickup.save();

      res.status(200).json({
        success: true,
        message: `Pickup status updated to '${status}'.`,
        pickup,
      });
    } catch (error) {
      console.error("Update Pickup Status Error:", error.message);
      res.status(500).json({
        success: false,
        message: "Server error while updating pickup status.",
      });
    }
  }
);

module.exports = router;