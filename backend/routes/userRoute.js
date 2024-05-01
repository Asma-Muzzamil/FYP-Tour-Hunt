const express = require("express");
const router = express.Router();
const Customer = require("../models/customerModel");
const BusinessOwner = require("../models/BusinessOwner");
const Gcustomer = require("../models/GoogleCustomerModal")
const GBusiness = require("../models/GoogleBusinessOwnerModal")
const TourPackage = require("../models/tourPackageModel");
const Restaurant = require("../models/restaurantModel");
const Accommodation = require("../models/hotelModel");
const Acc = require("../models/accommodationModel");
const Transport = require("../models/transportModel");
const Guide = require("../models/guideModel");
const Admin = require("../models/adminModel");
const Community = require("../models/community");
const CurrentUser = require("../models/currentUser");
const BusinessInvite = require("../models/businessInviteModel");
const Business = require("../models/businessModel");
const Payment = require("../models/paymentModel");
const Review = require("../models/reviewModel");
const Booking = require("../models/bookingModel");
const validator = require("email-validator");
const dns = require("dns");
const RequestsHistory = require("../models/requestsHistoryModel");
const PurchasedServices = require("../models/purchasedServicesModel");
const TourPackageReceipt = require("../models/tourPackageReceipt");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

// signup of customer
router.post("/registerCustomer", async (req, res) => {
  const { username, email, password, gender, userType } = req.body;
  try {
    // Check if a user with the same email already exists
    const existingUser = await Customer.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User with the same email already exists" });
    }

    // Check if the email is already registered as a Business Owner
    const existingOwner = await BusinessOwner.findOne({ email });
    if (existingOwner) {
      return res.status(400).json({ error: "A user with the same email already exists as a Business owner. Please use a different email or login to your existing account." });
    }

    // Hash the password before saving
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    console.log("customer registered in databse password", hashedPassword)
    // Create a new user with the hashed password
    const user = await Customer.create({ username, email, password: hashedPassword, gender, userType });
    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// signup of business owner
router.post("/registerBusinessOwner", async (req, res) => {
  const { username, email, password, gender, userType } = req.body;
  try {
    const existingCustomer = await Customer.findOne({ email });
    if (existingCustomer) {
      return res.status(400).json({ error: "A user with the same email already exists as a customer. Please use a different email or login to your existing account." });
    }

    const existingUser = await BusinessOwner.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User with the same email already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await BusinessOwner.create({ username, email, password: hashedPassword, gender, userType });
    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// signup of google logges-customer
router.post("/googleRegisterCustomer", async (req, res) => {
  const { username, email, userType } = req.body;
  try {
    // Check if a user with the same email already exists
    const existingUser = await Gcustomer.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User with the same email already exists" });
    }

    // Check if the email is already registered as a Business Owner
    const existingOwner = await GBusiness.findOne({ email });
    if (existingOwner) {
      return res.status(400).json({ error: "A user with the same email already exists as a Business owner. Please use a different email or login to your existing account." });
    }

    // Create a new user with the hashed password
    const user = await Gcustomer.create({ username, email, userType });
    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// signup of google logges-customer
router.post("/googleRegisterBusinessOwner", async (req, res) => {
  const { username, email, userType } = req.body;
  try {
    // Check if a user with the same email already existsGBusiness
    const existingUser = await GBusiness.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User with the same email already exists" });
    }

    // Check if the email is already registered as a Business Owner
    const existingOwner = await Gcustomer.findOne({ email });
    if (existingOwner) {
      return res.status(400).json({ error: "A user with the same email already exists as a Business owner. Please use a different email or login to your existing account." });
    }

    // Create a new user with the hashed password
    const user = await GBusiness.create({ username, email, userType });
    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// login
router.post("/setCurrentUser", async (req, res) => {
  const { email, password, username, userType } = req.body;

  try {
    let user;

    // Check if a password is provided
    if (password) {
      // Password is provided, check the respective collection based on userType
      if (userType === "customer") {
        user = await Customer.findOne({ email });
      } else if (userType === "businessOwner") {
        user = await BusinessOwner.findOne({ email });
      }
    } else {
      // No password provided, check Google-registered accounts collection
      if (userType === "customer") {
        user = await Gcustomer.findOne({ email });
      } else if (userType === "businessOwner") {
        user = await GBusiness.findOne({ email });
      }
    }

    // Check if a user exists
    if (!user) {
      // If the user doesn't exist and password is provided, return error
      if (password) {
        return res.status(400).json({ error: "User not found" });
      }
    }

    // Check if a password is provided and verify it
    if (password) {
      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        // Passwords don't match, return error
        return res.status(400).json({ error: "Invalid password" });
      }
    }

    // Generate JWT token
    // Add this line at the beginning of your route handler
    console.log("JWT_SECRET:", process.env.JWT_SECRET);
    const token = jwt.sign({ email, userType }, process.env.JWT_SECRET, { expiresIn: '30d' });
    console.log(token)

    // Save login data in the CurrentUser collection
    const currentUser = await CurrentUser.findOneAndUpdate(
      { _id: "660d33ef7d2bebc8e494c7c5" }, // Assuming you have a specific document ID for current user
      { email, username, userType },
      { upsert: true, new: true }
    );

    // Login successful, return success message along with user data and token
    return res.status(200).json({ message: "Login successful. Welcome to our site!", currentUser, token });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// find user using email
router.post("/findUserUsingEmail", async (req, res) => {
  const { email } = req.body;
  try {
    // Check if the email exists in the Customer collection
    const customer = await Customer.findOne({ email });
    if (customer) {
      return res.status(200).json({ user: customer, userType: "customer", username: customer.username , userId:customer._id });
    }

    // Check if the email exists in the BusinessOwner collection
    const businessOwner = await BusinessOwner.findOne({ email });
    if (businessOwner) {
      return res.status(200).json({ user: businessOwner, userType: "businessOwner", username: businessOwner.username, userId:businessOwner._id  });
    }

    // Check if the email exists in the GoogleCustomer collection
    const googleCustomer = await Gcustomer.findOne({ email });
    if (googleCustomer) {
      console.log("gcus checked")
      return res.status(200).json({ user: googleCustomer, userType: "customer", username: googleCustomer.username , userId:googleCustomer._id });
    }

    // Check if the email exists in the GoogleBusinessOwner collection
    const googleBusinessOwner = await GBusiness.findOne({ email });
    if (googleBusinessOwner) {
      console.log("checked")
      return res.status(200).json({ user: googleBusinessOwner, userType: "businessOwner", username: googleBusinessOwner.username , userId:googleBusinessOwner._id  });
    }

    // If the email is not found in any collection, return an error
    return res.status(204).json({ message: "No account found. Proceed with Google sign-up." });
    // return res.status(404).json({ message: "Account not found!" });
  } catch (error) {
    console.error("Error fetching user: ", error);
    return res.status(500).json({ message: "Internal server error!" });
  }
});

// Route to check if the email exists in the database and get the user type
router.post("/check-email", async (req, res) => {
  const { email } = req.body;
  try {
    const customer = await Customer.findOne({ email });
    if (customer) {
      return res.status(200).json({ message: "Email found", userType: "customer" });
    }

    const businessOwner = await BusinessOwner.findOne({ email });
    if (businessOwner) {
      return res.status(200).json({ message: "Email found", userType: "businessOwner" });
    }

    return res.status(404).json({ error: "Email not found" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Route to reset the password
router.put("/update-password", async (req, res) => {
  const { email, newPassword } = req.body;

  try {
    // Find the user by email in both Customer and BusinessOwner collections
    let user = await Customer.findOne({ email });
    if (!user) {
      user = await BusinessOwner.findOne({ email });
    }

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Hash the new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update the user's password with the hashed password
    user.password = hashedPassword;
    await user.save();

    // Password updated successfully
    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("Error updating password:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

//get admin
router.post("/admin", async (req, res) => {
  const { username, password } = req.body;
  console.log(username + "\n" + password);
  try {
    const admin = await Admin.findOne({ username, password });
    if (!admin) {
      return res.status(401).json({ message: "Authentication failed" });
    }
    res.status(200).json(admin);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

//get all tour packages
router.get("/tourpackages", async (req, res) => {
  try {
    const tourPackages = await TourPackage.find({ status: "approved" });
    res.status(200).json(tourPackages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

//get all restaurants
router.get("/restaurants", async (req, res) => {
  try {
    const restaurants = await Restaurant.find();
    res.status(200).json(restaurants);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

//get all accommodations
router.get("/accommodations", async (req, res) => {
  try {
    const accommodations = await Acc.find();
    res.status(200).json(accommodations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

//get all transports
router.get("/transports", async (req, res) => {
  try {
    const transports = await Transport.find();
    res.status(200).json(transports);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

//get all communities
router.get("/communities", async (req, res) => {
  try {
    const communities = await Community.find();
    res.status(200).json(communities);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

//create community
router.post("/createCommunity", async (req, res) => {
  try {
    const { communityName, users } = req.body;
    console.log(communityName + " " + users);
    const community = await Community.create({
      name: communityName,
      users: users,
    });
    console.log("Community successfully created!");
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

//get current user
router.get("/getCurrentUser", async (req, res) => {
  try {
    const currentUser = await CurrentUser.find();
    res.status(200).json(currentUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

//set current user
// router.post("/setCurrentUser", async (req, res) => {
//   try {
//     const { email, username } = req.body;
//     console.log(email + " " + username);
//     const currentUser = await CurrentUser.findByIdAndUpdate(
//       "65c693a127f5db879fe87dbe",
//       {
//         email,
//         username,
//       }
//     );
//     if (!currentUser) {
//       res
//         .status(400)
//         .json({ message: "No current user was found with this id" });
//     }
//     console.log("Current user updated successfully!");
//     res.status(200).json(currentUser);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// });

//make restaurant registration
router.post("/registerRestaurant", async (req, res) => {
  console.log("Request Body:", req.body); // Log request body for debugging
  const {
    userId,
    name,
    cuisine,
    location,
    contact,
    opening_hours,
    reservation,
    imageUrls,
  } = req.body;
  try {
    const restaurant = await Restaurant.create({
      userId: userId,
      name: name,
      cuisine: cuisine,
      location: location,
      contact: contact,
      opening_hours: opening_hours,
      reservation: reservation,
      imageUrls: imageUrls,
    });
    res.status(201).json(restaurant);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
});

// get restaurant
router.post("/getRestaurant", async (req, res) => {
  const { userId } = req.body; // Assuming userId is sent in the request body
  try {
    const restaurant = await Restaurant.find({ userId }); // Assuming userId matches the field in Accommodation model
    if (!restaurant) {
      return res.status(404).json({ error: "Restaurant details not found!" });
    }
    console.log("Restaurant found:", restaurant);
    return res.status(200).json(restaurant);
  } catch (error) {
    console.error("Error fetching Restaurant:", error);
    return res.status(500).json({ error: "Internal server error!" });
  }
});

// get single restaurant
router.get("/getRestaurant/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const restaurant = await Restaurant.findById({ _id: id });
    if (!restaurant) {
      return res.status(404).json("restaurant not found!");
    }
    return res.status(200).json(restaurant);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// edit restaurant
router.post("/editRestaurant", async (req, res) => {
  const {
    _id,
    userId,
    name,
    cuisine,
    location,
    contact,
    opening_hours,
    reservation,
    imageUrls,
  } = req.body;
  try {
    const restaurant = await Restaurant.findOneAndUpdate(
      { _id: _id },
      {
        userId,
        name,
        cuisine,
        location,
        contact,
        opening_hours,
        reservation,
        imageUrls,
      }
    );
    if (!restaurant) {
      return res.status(404).json("No restaurant detail found to be updated!");
    }
    return res.status(200).json("Restaurant detail  updated successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// delete restaurant
router.post("/deleteRestaurant", async (req, res) => {
  const { id } = req.body;
  try {
    const restaurant = await Restaurant.findOneAndDelete({ _id: id });
    if (!restaurant) {
      return res.status(404).json("No Restaurant details are deleted!");
    }
    return res.status(200).json("Restaurant details are deleted successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

//make accommodation registration
router.post("/registerAccommodation", async (req, res) => {
  const {
    userId,
    hotelname,
    roomType,
    price,
    ameniti,
    contact,
    location,
    services,
    time,
    imageUrls,
  } = req.body;

  try {
    // Create a new hotel using the Hotel model
    const hotel = await Accommodation.create({
      userId: userId,
      hotelname: hotelname,
      roomType: roomType,
      price: price,
      ameniti: ameniti,
      contact: contact,
      location: location,
      services: services,
      time: time,
      imageUrls: imageUrls,
    });

    res.status(201).json(hotel); // Send a success response with the created hotel
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message }); // Send an error response if registration fails
  }
});

// get accommodation
router.post("/getAccommodation", async (req, res) => {
  const { userId } = req.body; // Assuming userId is sent in the request body
  try {
    const accommodation = await Accommodation.find({ userId }); // Assuming userId matches the field in Accommodation model
    if (!accommodation) {
      return res
        .status(404)
        .json({ error: "Accommodation details not found!" });
    }
    console.log("Accommodation found:", accommodation);
    return res.status(200).json(accommodation);
  } catch (error) {
    console.error("Error fetching accommodation:", error);
    return res.status(500).json({ error: "Internal server error!" });
  }
});

// get single accommodation
router.get("/getAccommodation/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const accommodation = await Accommodation.findById({ _id: id });
    if (!accommodation) {
      return res.status(404).json("Tour Package not found!");
    }
    return res.status(200).json(accommodation);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// edit accommodation
router.post("/editAccommodation", async (req, res) => {
  const {
    _id,
    userId,
    hotelname,
    roomType,
    price,
    ameniti,
    contact,
    location,
    services,
    time,
    imageUrls,
  } = req.body;
  try {
    const accommodation = await Accommodation.findOneAndUpdate(
      { _id: _id },
      {
        userId,
        hotelname,
        roomType,
        price,
        ameniti,
        contact,
        location,
        services,
        time,
        imageUrls,
      }
    );
    if (!accommodation) {
      return res
        .status(404)
        .json("No Accomomdation detail found to be updated!");
    }
    return res.status(200).json("Accomodation detail  updated successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// delete accommodation
router.post("/deleteAccommodation", async (req, res) => {
  const { id } = req.body;
  try {
    const accomodation = await Accommodation.findOneAndDelete({ _id: id });
    if (!accomodation) {
      return res.status(404).json("No accomodation details are deleted!");
    }
    return res
      .status(200)
      .json("Accomodation details are deleted successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

//make transport registration
router.post("/registerTransport", async (req, res) => {
  console.log("Request Body:", req.body); // Log request body for debugging
  const {
    userId,
    companyName,
    price,
    amenities,
    departureLocation,
    destinationLocation,
    contact,
    transportations,
    capacity,
    imageUrls,
  } = req.body;
  console.log(req.body);
  try {
    const transport = await Transport.create({
      userId: userId,
      companyName: companyName,
      price: price,
      amenities: amenities,
      departureLocation: departureLocation,
      destinationLocation: destinationLocation,
      contact: contact,
      transportations: transportations,
      capacity: capacity,
      imageUrls: imageUrls,
    });
    res.status(201).json(transport);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
});

// get transport
router.post("/getTransport", async (req, res) => {
  const { userId } = req.body; // Assuming userId is sent in the request body
  try {
    const transport = await Transport.find({ userId }); // Assuming userId matches the field in Accommodation model
    if (!transport) {
      return res.status(404).json({ error: "Transposrt details not found!" });
    }
    console.log("Transport found:", transport);
    return res.status(200).json(transport);
  } catch (error) {
    console.error("Error fetching Transport:", error);
    return res.status(500).json({ error: "Internal server error!" });
  }
});

// get single transport
router.get("/getTransport/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const transport = await Transport.findById({ _id: id });
    if (!transport) {
      return res.status(404).json("Tour Package not found!");
    }
    return res.status(200).json(transport);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// edit transport
router.post("/editTransport", async (req, res) => {
  const {
    _id,
    userId,
    companyName,
    price,
    amenities,
    departureLocation,
    destinationLocation,
    contact,
    transportations,
    capacity,
    imageUrls,
  } = req.body;
  try {
    const accommodation = await Transport.findOneAndUpdate(
      { _id: _id },
      {
        userId,
        companyName,
        price,
        amenities,
        departureLocation,
        destinationLocation,
        contact,
        transportations,
        capacity,
        imageUrls,
      }
    );
    if (!accommodation) {
      return res.status(404).json("No Transport detail found to be updated!");
    }
    return res.status(200).json("Transport detail  updated successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// delete transport
router.post("/deleteTransport", async (req, res) => {
  const { id } = req.body;
  try {
    const transport = await Transport.findOneAndDelete({ _id: id });
    if (!transport) {
      return res.status(404).json("No accomodation details are deleted!");
    }
    return res
      .status(200)
      .json("Accomodation details are deleted successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// make guide registeration
router.post("/registerGuide", async (req, res) => {
  const {
    userId,
    name,
    contact,
    location,
    years_of_experience,
    specialization,
    languages,
    imageUrls,
  } = req.body;

  try {
    // Create a new guide using the Guide model
    const guide = await Guide.create({
      userId: userId,
      name: name,
      contact: contact,
      location: location,
      years_of_experience: years_of_experience,
      specialization: specialization,
      languages: languages,
      imageUrls: imageUrls,
    });

    res.status(201).json(guide); // Send a success response with the created guide
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message }); // Send an error response if registration fails
  }
});

// get
router.post("/getGuide", async (req, res) => {
  const { userId } = req.body; // Assuming userId is sent in the request body
  try {
    const guide = await Guide.find({ userId }); // Assuming userId matches the field in Accommodation model
    if (!guide) {
      return res.status(404).json({ error: "guide details not found!" });
    }
    console.log("guide found:", guide);
    return res.status(200).json(guide);
  } catch (error) {
    console.error("Error fetching guide:", error);
    return res.status(500).json({ error: "Internal server error!" });
  }
});

// get single guide
router.get("/getGuide/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const guide = await Guide.findById({ _id: id });
    if (!guide) {
      return res.status(404).json("guide  not found!");
    }
    return res.status(200).json(guide);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// edit guide
router.post("/editGuide", async (req, res) => {
  const {
    _id,
    userId,
    name,
    contact,
    location,
    years_of_experience,
    specialization,
    languages,
    imageUrls,
  } = req.body;
  try {
    const guide = await Guide.findOneAndUpdate(
      { _id: _id },
      {
        userId,
        name,
        contact,
        location,
        years_of_experience,
        specialization,
        languages,
        imageUrls,
      }
    );
    if (!guide) {
      return res.status(404).json("No guide detail found to be updated!");
    }
    return res.status(200).json("guide detail  updated successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// delete guide
router.post("/deleteGuide", async (req, res) => {
  const { id } = req.body;
  try {
    const guide = await Guide.findOneAndDelete({ _id: id });
    if (!guide) {
      return res.status(404).json("No guide details are deleted!");
    }
    return res.status(200).json("guide details are deleted successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get user id
router.post("/getUserId", async (req, res) => {
  const { email } = req.body;
  try {
    // Find customer based on email
    const customer = await Customer.findOne({ email });

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    // If customer is found, return their user id
    return res.status(200).json(customer);
  } catch (error) {
    console.error("Error fetching customer:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// // find user using email---faizan
// router.post("/findUserUsingEmail", async (req, res) => {
//   const { email } = req.body;
//   console.log(email);
//   try {
//     const customer = await Customer.findOne({ email });
//     if (!customer) {
//       return res.status(404).json({ message: "Customer not found!" });
//     }
//     return res.status(200).json(customer);
//   } catch (error) {
//     console.error("Error fetching customer: ", error);
//     return res.status(500).json({ message: "Internal server error!" });
//   }
// });

// get all business invites
router.get("/getBusinessInvites", async (req, res) => {
  try {
    const pendingBusinessInvites = await Business.find({ status: "Pending" });
    if (!pendingBusinessInvites || pendingBusinessInvites.length === 0) {
      return res
        .status(404)
        .json({ message: "No pending business invites found" });
    }
    return res.status(200).json(pendingBusinessInvites);
  } catch (error) {
    console.error("Error fetching pending business invites: ", error);
    return res.status(500).json({ message: "Internal server error!" });
  }
});

// get a business
router.post("/getBusiness", async (req, res) => {
  const { id } = req.body;
  try {
    const business = await Business.findOne({ userId: id });
    if (!business) {
      return res.status(404).json("No business found!");
    }
    res.status(200).json(business);
  } catch (error) {
    res.status(500).json({ message: "Internal server error!" });
  }
});

//create a business
router.post("/registerBusiness", async (req, res) => {
  const {
    userId,
    businessName,
    country,
    province,
    city,
    contact,
    services,
    status,
    cnic,
  } = req.body;
  try {
    const business = await Business.create({
      userId,
      businessName,
      country,
      province,
      city,
      contact,
      services,
      status,
      cnic,
    });
    res.status(200).json(business);
  } catch (error) {
    res.status(500).json({ message: "Internal server error!" });
  }
});

// approve a business
router.post("/approveBusiness", async (req, res) => {
  const {
    userId,
    businessName,
    country,
    province,
    city,
    contact,
    services,
    status,
  } = req.body;
  try {
    const business = await Business.findOneAndUpdate(
      { userId: userId },
      {
        userId,
        businessName,
        country,
        province,
        city,
        contact,
        services,
        status,
      }
    );
    res.status(200).json(business);
  } catch (error) {
    res.status(500).json({ message: "Internal server error!" });
  }
});

// delete business invite
router.post("/deleteBusinessInvite", async (req, res) => {
  const {
    id,
    userId,
    businessName,
    country,
    province,
    city,
    contact,
    services,
    status,
  } = req.body;
  try {
    await Business.findOneAndUpdate(
      { _id: id },
      {
        _id: id,
        userId,
        businessName,
        country,
        province,
        city,
        contact,
        services,
        status,
      }
    );
    res.status(200).json({ message: "Business Invite successfully deleted!" });
  } catch (error) {
    res.status(500).json({ message: "No business invite found with give id" });
  }
});

// reinvoke business request
router.post("/reinvokeBusinessRequest", async (req, res) => {
  const {
    id,
    userId,
    businessName,
    country,
    province,
    city,
    contact,
    services,
    status,
  } = req.body;
  try {
    await Business.findOneAndUpdate(
      { _id: id },
      {
        _id: id,
        userId,
        businessName,
        country,
        province,
        city,
        contact,
        services,
        status,
      }
    );
    res.status(200).json({ message: "Business Request Reinvoked!" });
  } catch (error) {
    res.status(500).json({ message: "No business invite found with give id" });
  }
});

// delete business
router.post("/deleteBusiness", async (req, res) => {
  const { id } = req.body;
  try {
    await Business.findByIdAndDelete({ _id: id });
    res.status(200).json("Business successfully deleted!");
  } catch (error) {
    res.status(500).json("Internal server error!");
  }
});

// get a business invite
router.post("/getBusinessInvite", async (req, res) => {
  const { id } = req.body;
  try {
    const businessInvite = await BusinessInvite.findOne({ userId: id });
    if (!businessInvite) {
      return res.status(404).json("No business found!");
    }
    res.status(200).json(businessInvite);
  } catch (error) {
    res.status(500).json({ message: "Internal server error!" });
  }
});

// update a business
router.post("/updateBusiness", async (req, res) => {
  const { business } = req.body;
  console.log(business);
  try {
    const updatedBusiness = await Business.findOneAndUpdate(
      { _id: business._id }, // Find business by ID
      { services: business.services }, // Update services
      { new: true } // Return the updated document
    );

    if (!updatedBusiness) {
      return res.status(404).json("No business found with given id!");
    }

    res.status(200).json("Business updated successfully!");
  } catch (error) {
    console.log("Server error:", error);
    res.status(500).json("Internal server error!");
  }
});

// update business profile
router.post("/updateBusinessProfile", async (req, res) => {
  const { _id, businessName, location, contact, cnic } = req.body;
  try {
    const updatedBusiness = await Business.findOneAndUpdate(
      { _id: _id },
      {
        businessName,
        location,
        contact,
        cnic,
      }
    );
    if (!updatedBusiness) {
      return res.status(404).json("Business not found!");
    }
    return res.status(200).json("Business updated successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// tour package business registration
router.post("/registerBusinessTourPackage", async (req, res) => {
  try {
    const {
      name,
      departureCity,
      city,
      breakfast,
      lunch,
      dinner,
      transportType,
      hotelCompanyName,
      tourDuration,
      foodPrice,
      hotelRoomExpensePerPerson,
      transportExpensePerPerson,
      imageUrls,
      price,
      destination,
      province,
      country,
      status,
      userId,
      businessName,
    } = req.body;

    // Create a new TourPackage document
    const newTourPackage = new TourPackage({
      name,
      departureCity,
      city,
      breakfast,
      lunch,
      dinner,
      transportType,
      hotelCompanyName,
      tourDuration,
      foodPrice,
      hotelRoomExpensePerPerson,
      transportExpensePerPerson,
      imageUrls,
      price,
      destination,
      province,
      country,
      status,
      userId,
      businessName,
    });

    // Save the new TourPackage document to the database
    await newTourPackage.save();

    res
      .status(201)
      .json({ success: true, message: "Tour package registered successfully" });
  } catch (error) {
    console.error("Error registering tour package:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to register tour package" });
  }
});

// get approved business tour package
router.post("/getBusinessTourPackages", async (req, res) => {
  const { userId } = req.body;
  try {
    const tourPackage = await TourPackage.find({
      userId: userId,
      status: "approved",
    });
    if (!tourPackage) {
      return res.status(404).json("Tour Packages not found for this uer!");
    }
    return res.status(200).json(tourPackage);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get pending business tour package
router.post("/getPendingBusinessTourPackages", async (req, res) => {
  const { userId } = req.body;
  try {
    const tourPackage = await TourPackage.find({
      userId: userId,
      status: "pending",
    });
    if (!tourPackage) {
      return res.status(404).json("Tour Packages not found for this uer!");
    }
    return res.status(200).json(tourPackage);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get single business tour package
router.get("/getTourPackage/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const tourPackage = await TourPackage.findById({ _id: id });
    if (!tourPackage) {
      return res.status(404).json("Tour Package not found!");
    }
    return res.status(200).json(tourPackage);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// edit business tour package
router.post("/editBusinessTourPackage", async (req, res) => {
  const {
    _id,
    name,
    departureCity,
    city,
    breakfast,
    lunch,
    dinner,
    transportType,
    hotelCompanyName,
    tourDuration,
    foodPrice,
    hotelRoomExpensePerPerson,
    transportExpensePerPerson,
    imageUrls,
    price,
    destination,
    province,
    country,
    status,
    userId,
    businessName,
  } = req.body;
  try {
    const tourPackage = await TourPackage.findOneAndUpdate(
      { _id: _id },
      {
        name,
        departureCity,
        city,
        breakfast,
        lunch,
        dinner,
        transportType,
        hotelCompanyName,
        tourDuration,
        foodPrice,
        hotelRoomExpensePerPerson,
        transportExpensePerPerson,
        imageUrls,
        price,
        destination,
        province,
        country,
        status,
        userId,
        businessName,
      }
    );
    if (!tourPackage) {
      return res.status(404).json("No tour package found to be updated!");
    }
    return res.status(200).json("Tour Package updated successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// delete business tour package
router.post("/deleteBusinessTourPackage", async (req, res) => {
  const { id } = req.body;
  try {
    const tourPackage = await TourPackage.findOneAndDelete({ _id: id });
    if (!tourPackage) {
      return res.status(404).json("No tour package deleted!");
    }
    return res.status(200).json("Tour package deleted successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// store payment
router.post("/savePayment", async (req, res) => {
  const {
    serviceId,
    fullName,
    userId,
    serviceType,
    serviceName,
    amount,
    status,
  } = req.body;
  try {
    const payment = new Payment({
      serviceId,
      fullName,
      userId,
      serviceType,
      serviceName,
      amount,
      status,
    });
    await payment.save();
    return res.status(200).json("Payment saved successfully!");
  } catch (errro) {
    return res.status(500).json("Internal server error!");
  }
});

// update payment
router.post("/updatePayment", async (req, res) => {
  const { serviceId, userId, serviceType, serviceName, amount, status } =
    req.body;
  try {
    const review = await Payment.findOneAndUpdate(
      { serviceId: serviceId },
      {
        serviceId,
        userId,
        serviceType,
        serviceName,
        amount,
        status,
      }
    );
    if (!review) {
      return res.status(404).json("No payment with service id: " + serviceId);
    }
    return res.status(200).json("Payment updated successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get user payments
router.post("/getPayments", async (req, res) => {
  const { userId } = req.body;
  try {
    const payments = await Payment.find({ userId: userId });
    if (!payments) {
      return res.status(404).json("No payments found!");
    }
    return res.status(200).json(payments);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// save booking
router.post("/saveBooking", async (req, res) => {
  const {
    buyerId,
    sellerId,
    serviceId,
    serviceName,
    buyerName,
    sellerName,
    buyerEmail,
    sellerEmail,
    serviceType,
    amountPaid,
  } = req.body;
  try {
    const booking = new Booking({
      buyerId,
      sellerId,
      serviceId,
      serviceName,
      buyerName,
      sellerName,
      buyerEmail,
      sellerEmail,
      serviceType,
      amountPaid,
    });
    await booking.save();
    return res.status(200).json("Booking saved successfully!");
  } catch (errro) {
    return res.status(500).json("Internal server error!");
  }
});

// get bookings of a customer
router.post("/getBookings", async (req, res) => {
  const { userId } = req.body;
  try {
    const bookings = await Booking.find({ buyerId: userId });
    if (!bookings) {
      return res.status(404).json("No bookings were found for this user!");
    }
    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// save a review
router.post("/saveReview", async (req, res) => {
  const {
    serviceId,
    userId,
    username,
    email,
    serviceName,
    serviceType,
    rating,
    comment,
  } = req.body;
  try {
    const review = await Review.create({
      serviceId,
      userId,
      username,
      email,
      serviceName,
      serviceType,
      rating,
      comment,
    });
    return res.status(200).json("Review saved successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get not reviewed
router.post("/getNotReviewed", async (req, res) => {
  const { userId } = req.body;
  try {
    const payments = await Payment.find({
      userId: userId,
      status: "not reviewed",
    });
    if (!payments) {
      return res.status(404).json("No payments found!");
    }
    return res.status(200).json(payments);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get reviewed
router.post("/getReviews", async (req, res) => {
  const { userId } = req.body;
  try {
    const reviews = await Review.find({
      userId: userId,
    });
    if (!reviews) {
      return res.status(404).json("No reviews found!");
    }
    return res.status(200).json(reviews);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get all reviews for admin
router.get("/getReviews", async (req, res) => {
  try {
    const reviews = await Review.find();
    if (!reviews) {
      return res.status(404).json("No reviews found!");
    }
    return res.status(200).json(reviews);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Query the database to find a user with the provided email and password
    const customer = await Customer.findOne({ email, password });
    if (!customer) {
      return res.status(401).json({ message: "Authentication failed" });
    }
    // console.log("customer found");
    // Authentication successful
    return res.status(200).json(customer);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// find ratings of a service
router.post("/tourPackageRatings", async (req, res) => {
  const { serviceId } = req.body;
  try {
    const reviews = await Review.find({ serviceId: serviceId });
    if (!reviews) {
      return res.status(404).json("No reviews were found!");
    }
    const ratings = reviews.map((d) => d.rating);
    return res.status(200).json(ratings);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get requests history
router.get("/getRequestsHistory", async (req, res) => {
  try {
    const requestsHistory = await RequestsHistory.find();
    if (!requestsHistory) {
      return res.status(404).json("No requests history yet!");
    }
    return res.status(200).json(requestsHistory);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// save request
router.post("/saveRequest", async (req, res) => {
  const { userId, username, email, requestType, requestName, requestStatus } =
    req.body;
  try {
    const request = await RequestsHistory.create({
      userId,
      username,
      email,
      requestType,
      requestName,
      requestStatus,
    });
    return res.status(200).json("Request saved successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get user details
router.post("/getUserDetails", async (req, res) => {
  const { userId } = req.body;
  try {
    const user = await Customer.findOne({ _id: userId });
    if (!user) {
      return res.status(404).json("User not found!");
    }
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get Pending tour packages for admin
router.get("/getPendingTourPackages", async (req, res) => {
  try {
    const tourPackages = await TourPackage.find({ status: "pending" });
    if (!tourPackages) {
      return res.status(404).json("No tour package pending for approval!");
    }
    return res.status(200).json(tourPackages);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get pending tour packages requests for customer
router.post("/getPendingTourPackages", async (req, res) => {
  const { userId } = req.body;
  try {
    const tourPackages = await TourPackage.find({
      status: "pending",
      userId: userId,
    });
    if (!tourPackages) {
      return res.status(404).json("No tour package pending for approval!");
    }
    return res.status(200).json(tourPackages);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// save purchased service by customer
router.post("/savePurchasedService", async (req, res) => {
  const {
    buyerId,
    sellerId,
    serviceId,
    serviceName,
    buyerName,
    buyerEmail,
    sellerName,
    sellerEmail,
    serviceType,
    amountPaid,
  } = req.body;
  try {
    const purchasedService = await PurchasedServices.create({
      buyerId,
      sellerId,
      serviceId,
      serviceName,
      buyerName,
      buyerEmail,
      sellerName,
      sellerEmail,
      serviceType,
      amountPaid,
    });
    return res.status(200).json("Purchased service saved successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get purchased services for business owner
router.post("/getPurchasedServices", async (req, res) => {
  const { userId } = req.body;
  try {
    const purchasedServices = await PurchasedServices.find({
      sellerId: userId,
    });
    if (!purchasedServices) {
      return res.status(404).json("No purchased services were found!");
    }
    return res.status(200).json(purchasedServices);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// save a tour package receipt
router.post("/saveTourPackageReceipt", async (req, res) => {
  const {
    userId,
    name,
    departureCity,
    destinationCity,
    bookingDate,
    departureDate,
    arrivalDate,
    tourDuration,
    hotelRoomExpensePerPerson,
    numberOfRooms,
    transportExpensePerPerson,
    foodPrice,
    price,
  } = req.body;
  try {
    const tourPackageReceipt = await TourPackageReceipt.create({
      userId,
      name,
      departureCity,
      destinationCity,
      bookingDate,
      departureDate,
      arrivalDate,
      tourDuration,
      hotelRoomExpensePerPerson,
      numberOfRooms,
      transportExpensePerPerson,
      foodPrice,
      price,
    });
    return res.status(200).json("Tour package receipt saved successfully!");
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

// get tour package receipts for a customer
router.post("/getTourPackageReceipts", async (req, res) => {
  const { userId } = req.body;
  try {
    const tourPackageReceipts = await TourPackageReceipt.find({
      userId: userId,
    });
    if (!tourPackageReceipts) {
      return res.status(404).json("No tour package receipt was found!");
    }
    return res.status(200).json(tourPackageReceipts);
  } catch (error) {
    return res.status(500).json("Internal server error!");
  }
});

//


// EMAIL VALIDATION

router.post("/validate-email", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  // Validate email format
  if (!validator.validate(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  // Extract domain from email
  const domain = email.split("@")[1];
  console.log("Domain:", domain); // Log the extracted domain for debugging

  // Check if domain exists
  dns.resolve(domain, "MX", (err, addresses) => {
    if (err) {
      console.error("DNS Error:", err); // Log DNS resolution error for debugging
      return res.status(400).json({ error: "Invalid domain" });
    } else {
      console.log("MX Records:", addresses); // Log MX records for debugging
      // Email and domain are valid
      res.json({ success: true });
    }
  });
});

// router.get("/getBusinessCounts", async (req, res) => {
//   try {
//     // Fetch all business requests
//     const allBusiness = await Business.find();

//     // Group business requests by month
//     const monthlyCounts = {};
//     allBusiness.forEach(business => {
//       const month = new Date(business.createdAt).getMonth() + 1; // Extracting the month (adding 1 since month index starts from 0)
//       const year = new Date(business.createdAt).getFullYear(); // Extracting the year
//       const monthYear = `${year}-${month < 10 ? '0' + month : month}`; // Creating month-year string
//       monthlyCounts[monthYear] = monthlyCounts[monthYear] ? monthlyCounts[monthYear] + 1 : 1;
//     });

//     // Convert monthlyCounts object to an array of objects
//     const chartData = Object.entries(monthlyCounts).map(([label, value]) => ({ x: label, y: value }));

//     console.log("Monthly request counts:", chartData); // Log the monthly counts

//     res.status(200).json(chartData);
//   } catch (error) {
//     console.error("Error fetching monthly request counts:", error);
//     res.status(500).json({ message: "Internal server error!" });
//   }
// });

// router.get("/getPendingRequestCounts", async (req, res) => {
//   console.log("I am in pending");
//   try {
//       // Fetch all pending business requests
//       const pendingBusiness = await Business.find({ status: "Pending" });
      
//       // Group pending business requests by month
//       const monthlyCounts = {};
//       pendingBusiness.forEach(business => {
//           const month = new Date(business.createdAt).getMonth() + 1; // Extracting the month (adding 1 since month index starts from 0)
//           const year = new Date(business.createdAt).getFullYear(); // Extracting the year
//           const monthYear = `${year}-${month < 10 ? '0' + month : month}`; // Creating month-year string
//           monthlyCounts[monthYear] = monthlyCounts[monthYear] ? monthlyCounts[monthYear] + 1 : 1;
//       });

//       // Convert monthlyCounts object to an array of objects
//       const chartData = Object.entries(monthlyCounts).map(([label, value]) => ({ y: label, x: value }));

//       console.log("Monthly pending request counts:", chartData); // Log the monthly counts

//       res.status(200).json(chartData);
//   } catch (error) {
//       console.error("Error fetching monthly pending request counts:", error);
//       res.status(500).json({ message: "Internal server error!" });
//   }
// });

// router.get("/getApprovedRequestCounts", async (req, res) => {
//   console.log("I am in pending");
//   try {
//       // Fetch all pending business requests
//       const pendingBusiness = await Business.find({ status: "Approved" });
      
//       // Group pending business requests by month
//       const monthlyCounts = {};
//       pendingBusiness.forEach(business => {
//           const month = new Date(business.createdAt).getMonth() + 1; // Extracting the month (adding 1 since month index starts from 0)
//           const year = new Date(business.createdAt).getFullYear(); // Extracting the year
//           const monthYear = `${year}-${month < 10 ? '0' + month : month}`; // Creating month-year string
//           monthlyCounts[monthYear] = monthlyCounts[monthYear] ? monthlyCounts[monthYear] + 1 : 1;
//       });

//       // Convert monthlyCounts object to an array of objects
//       const chartData = Object.entries(monthlyCounts).map(([label, value]) => ({ y: label, x: value }));

//       console.log("Monthly pending request counts:", chartData); // Log the monthly counts

//       res.status(200).json(chartData);
//   } catch (error) {
//       console.error("Error fetching monthly pending request counts:", error);
//       res.status(500).json({ message: "Internal server error!" });
//   }
// });

// Backend route to fetch customer counts grouped by month
router.get("/getCustomerCounts", async (req, res) => {
  try {
    // Fetch all customers
    const allCustomers = await Customer.find();

    // Fetch all gold customers
    const allGoldCustomers = await Gcustomer.find();

    // Combine all customers into one array
    const allCombinedCustomers = [...allCustomers, ...allGoldCustomers];

    // Group customers by month
    const monthlyCounts = {};
    allCombinedCustomers.forEach(customer => {
      const month = new Date(customer.createdAt).getMonth() + 1; // Extracting the month (adding 1 since month index starts from 0)
      const year = new Date(customer.createdAt).getFullYear(); // Extracting the year
      const monthYear = `${year}-${month < 10 ? '0' + month : month}`; // Creating month-year string
      monthlyCounts[monthYear] = monthlyCounts[monthYear] ? monthlyCounts[monthYear] + 1 : 1;
    });

    // Convert monthlyCounts object to an array of objects
    const chartData = Object.entries(monthlyCounts).map(([label, value]) => ({ x: label, y: value }));

    console.log("Monthly customer counts:", chartData); // Log the monthly counts

    res.status(200).json(chartData);
  } catch (error) {
    console.error("Error fetching monthly customer counts:", error);
    res.status(500).json({ message: "Internal server error!" });
  }
});

router.get("/getRequestCounts", async (req, res) => {
  try {
    // Fetch all business requests
    const allBusiness = await Business.find();

    // Group business requests by month and status (pending or approved)
    const monthlyCounts = {
      pending: {},
      approved: {}
    };

    allBusiness.forEach(business => {
      const month = new Date(business.createdAt).getMonth() + 1; // Extracting the month (adding 1 since month index starts from 0)
      const year = new Date(business.createdAt).getFullYear(); // Extracting the year
      const monthYear = `${year}-${month < 10 ? '0' + month : month}`; // Creating month-year string
      
      // Increment count based on status
      if (business.status === 'Pending') {
        monthlyCounts.pending[monthYear] = monthlyCounts.pending[monthYear] ? monthlyCounts.pending[monthYear] + 1 : 1;
      } else if (business.status === 'Approved') {
        monthlyCounts.approved[monthYear] = monthlyCounts.approved[monthYear] ? monthlyCounts.approved[monthYear] + 1 : 1;
      }
    });

    // Convert monthlyCounts object to arrays of objects for pending and approved requests
    const pendingData = Object.entries(monthlyCounts.pending).map(([label, value]) => ({ x: label, y: value }));
    const approvedData = Object.entries(monthlyCounts.approved).map(([label, value]) => ({ x: label, y: value }));

    console.log("Monthly pending request counts:", pendingData);
    console.log("Monthly approved request counts:", approvedData);

    res.status(200).json({ pendingData, approvedData });
  } catch (error) {
    console.error("Error fetching monthly request counts:", error);
    res.status(500).json({ message: "Internal server error!" });
  }
});










module.exports = router;
