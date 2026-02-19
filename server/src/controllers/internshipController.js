const Internship = require("../models/Internship");

// ===============================
// CREATE Internship
// ===============================
exports.createInternship = async (req, res) => {
  try {
    const { company, role, status } = req.body;

    const internship = await Internship.create({
      user: req.user._id,
      company,
      role,
      status,
    });

    res.status(201).json(internship);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
// GET All Internships (User-specific)
// ===============================
exports.getInternships = async (req, res) => {
  try {
    const internships = await Internship.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(internships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
// UPDATE Internship
// ===============================
exports.updateInternship = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    if (internship.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    internship.company = req.body.company || internship.company;
    internship.role = req.body.role || internship.role;
    internship.status = req.body.status || internship.status;

    const updatedInternship = await internship.save();

    res.status(200).json(updatedInternship);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
// DELETE Internship
// ===============================
exports.deleteInternship = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    if (internship.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await internship.deleteOne();

    res.status(200).json({ message: "Internship deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
// GET Internship Stats
// ===============================
exports.getInternshipStats = async (req, res) => {
  try {
    const stats = await Internship.aggregate([
      {
        $match: { user: req.user._id },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const formattedStats = {
      Applied: 0,
      Interview: 0,
      Rejected: 0,
      Offer: 0,
    };

    stats.forEach((item) => {
      formattedStats[item._id] = item.count;
    });

    res.status(200).json(formattedStats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// ===============================
// GET All Internships (with Filtering & Search)
// ===============================
exports.getInternships = async (req, res) => {
  try {
    const { status, search } = req.query;

    let queryObject = {
      user: req.user._id,
    };

    // Filter by status
    if (status) {
      queryObject.status = status;
    }

    // Search by company name (case-insensitive)
    if (search) {
      queryObject.company = {
        $regex: search,
        $options: "i",
      };
    }

    const internships = await Internship.find(queryObject).sort({
      createdAt: -1,
    });

    res.status(200).json(internships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

