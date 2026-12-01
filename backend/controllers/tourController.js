import Tour from "../models/Tour.js";
import tourData from "../data/tourData.js";

// GET ALL TOURS
const getAllTours = async (req, res) => {
  const page = parseInt(req.query.page) || 0;

  try {
    const tours = await Tour.find()
      .sort({ createdAt: -1 })
      .populate("reviews")
      .skip(page * 12)
      .limit(12);

    res.status(200).json({
      success: true,
      data: tours,
      count: tours.length,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// GET SINGLE TOUR
const getSingleTour = async (req, res) => {
  try {
    const tourId = req.params.id;

    const tour = await Tour.findById(tourId).populate("reviews");

    if (!tour) {
      return res.status(404).json({
        success: false,
        message: "Tour not found",
      });
    }

    res.status(200).json({
      success: true,
      data: tour,
      message: "Tour fetched successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// CREATE TOUR
const createTour = async (req, res) => {
  try {
    const {
      title,
      city,
      state,
      address,
      distance,
      photo,
      desc,
      price,
      maxGroupSize,
      bestTime,
      budget,
      crowd,
      weather,
      category,
      featured,
    } = req.body;

    const newTour = new Tour({
      title,
      city,
      state,
      address,
      distance,
      photo,
      desc,
      price,
      maxGroupSize,
      bestTime,
      budget,
      crowd,
      weather,
      category,
      featured,
    });

    await newTour.save();

    res.status(201).json({
      success: true,
      message: "Tour created successfully",
      data: newTour,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// UPDATE TOUR
const updateTour = async (req, res) => {
  try {
    const tourId = req.params.id;

    const updatedTour = await Tour.findByIdAndUpdate(
      tourId,
      { ...req.body },
      { new: true }
    );

    if (!updatedTour) {
      return res.status(404).json({
        success: false,
        message: "Tour not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Tour updated successfully",
      data: updatedTour,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// DELETE TOUR
const deleteTour = async (req, res) => {
  try {
    const tourId = req.params.id;

    const deletedTour = await Tour.findByIdAndDelete(tourId);

    if (!deletedTour) {
      return res.status(404).json({
        success: false,
        message: "Tour not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Tour deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// SEARCH TOUR
const getTourBySearch = async (req, res) => {
  try {
    const {
      search,
      minPrice,
      maxPrice,
      state,
      category,
      weather,
    } = req.query;

    let query = {};

    // SEARCH BY TITLE OR CITY
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { city: { $regex: search, $options: "i" } },
      ];
    }

    // SEARCH BY PRICE
    if (minPrice && maxPrice) {
      query.price = {
        $gte: Number(minPrice),
        $lte: Number(maxPrice),
      };
    }

    // FILTER BY STATE
    if (state) {
      query.state = state;
    }

    // FILTER BY CATEGORY
    if (category) {
      query.category = category;
    }

    // FILTER BY WEATHER
    if (weather) {
      query.weather = weather;
    }

    const tours = await Tour.find(query).populate("reviews");

    res.status(200).json({
      success: true,
      count: tours.length,
      data: tours,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// FEATURED TOURS
const getFeaturedTour = async (req, res) => {
  try {
    const featuredTours = await Tour.find({
      featured: true,
    })
      .populate("reviews")
      .limit(12);

    res.status(200).json({
      success: true,
      count: featuredTours.length,
      data: featuredTours,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// TOTAL TOUR COUNT
const getTourCount = async (req, res) => {
  try {
    const count = await Tour.countDocuments();

    res.status(200).json({
      success: true,
      data: count,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ADD ALL INDIA TOUR DATA
const addTours = async (req, res) => {
  try {
    await Tour.insertMany(tourData);

    res.status(201).json({
      success: true,
      message: "India tour data added successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to add tours",
    });
  }
};

// GET ALL TOURS SIMPLE API
const getTours = async (req, res) => {
  try {
    const tours = await Tour.find();

    res.status(200).json({
      success: true,
      data: tours,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// SMART BUDGET PLANNER (UNIQUE FEATURE)
const smartPlanner = async (req, res) => {
  try {
    const { budget } = req.body;

    let tours = [];

    if (budget <= 10000) {
      tours = await Tour.find({
        price: { $lte: 10000 },
      });
    } else if (budget <= 20000) {
      tours = await Tour.find({
        price: { $lte: 20000 },
      });
    } else {
      tours = await Tour.find();
    }

    res.status(200).json({
      success: true,
      data: tours,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export {
  getAllTours,
  getSingleTour,
  createTour,
  updateTour,
  deleteTour,
  getTourBySearch,
  getFeaturedTour,
  getTourCount,
  addTours,
  getTours,
  smartPlanner,
};