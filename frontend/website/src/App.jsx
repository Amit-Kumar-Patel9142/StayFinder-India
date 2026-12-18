
import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
  signOut
} from "firebase/auth";

import { auth } from "./firebase";
import "./App.css";

const hostels = [
  {
    id: 1,
    name: "The Urban Nest",
    city: "Patna",
    location: "Boring Road, Patna",
    address: "Boring Road, Near P&M Mall, Patna, Bihar",
    ownerPhone: "",
    availability: "Available",
    price: 6500,
    type: "Boys Hostel",
    rating: 4.8,
    facilities: ["Wi-Fi", "AC", "Food", "Laundry", "Security"],
    roomTypes: ["Single Sharing", "Double Sharing", "Triple Sharing"],
    image:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800",
    images: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
      "https://images.unsplash.com/photo-1560185008-8a6f5c8b8c9a?w=800",
    ],
  },
  {
    id: 2,
    name: "Green Valley Stay",
    city: "Delhi",
    location: "Laxmi Nagar, Delhi",
    ownerPhone: "",
    availability: "Available",
    price: 8500,
    type: "Girls Hostel",
    rating: 4.7,
    facilities: ["Wi-Fi", "AC", "Food", "Laundry", "Security"],
    roomTypes: ["Single Sharing", "Double Sharing", "Triple Sharing"],
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800",
    ],
  },
  {
    id: 3,
    name: "Student Paradise",
    city: "Bangalore",
    location: "BTM Layout, Bangalore",
    ownerPhone: "",
    availability: "Available",
    price: 7500,
    type: "Co-living",
    rating: 4.9,
    facilities: ["Wi-Fi", "AC", "Food", "Laundry", "Security"],
    roomTypes: ["Single Sharing", "Double Sharing", "Triple Sharing"],
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    ],
  },
];

function App() {
  const [city, setCity] = useState("");
  const [maxPrice, setMaxPrice] = useState(20000);
  const [hostelList, setHostelList] = useState(() => {
    const savedHostels = localStorage.getItem("stayfinderHostels");
    return savedHostels ? JSON.parse(savedHostels) : hostels;
  });
  const [search, setSearch] = useState("");

  const [type, setType] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedReviewHostel, setSelectedReviewHostel] = useState(null);
  const [hostelReviews, setHostelReviews] = useState([]);
  useEffect(() => {
    const savedFavorites = JSON.parse(
      localStorage.getItem("stayfinderFavorites") || "[]"
    );

    setFavorites(savedFavorites);
  }, []);
  useEffect(() => {
    const savedReviews = JSON.parse(
      localStorage.getItem("stayfinderReviews") || "[]"
    );

    setHostelReviews(savedReviews);
  }, []);
  const [selectedHostel, setSelectedHostel] = useState(null);
  const [showOwnerDashboard, setShowOwnerDashboard] = useState(false);
  const [showAddHostel, setShowAddHostel] = useState(false);
  const [showEditHostel, setShowEditHostel] = useState(false);
  const [editingHostel, setEditingHostel] = useState(null);

  const [newHostel, setNewHostel] = useState({
    name: "",
    city: "",
    location: "",
    price: "",
    type: "Boys Hostel",
    image: "",
  });
  const [selectedImage, setSelectedImage] = useState("");
  const [showBooking, setShowBooking] = useState(false);
  const [bookings, setBookings] = useState(() => {
    return JSON.parse(localStorage.getItem("stayfinderBookings") || "[]");
  });
  useEffect(() => {
    localStorage.setItem(
      "stayfinderBookings",
      JSON.stringify(bookings)
    );
  }, [bookings]);
  useEffect(() => {
    localStorage.setItem(
      "stayfinderHostels",
      JSON.stringify(hostelList)
    );
  }, [hostelList]);
  const [showMyBookings, setShowMyBookings] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [checkInDate, setCheckInDate] = useState("");
  const [roomType, setRoomType] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);
  const [showProfile, setShowProfile] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("stayfinderTheme") === "dark";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileName, setProfileName] = useState(
    localStorage.getItem("profileName") || ""
  );

  const [profileEmail, setProfileEmail] = useState(
    localStorage.getItem("profileEmail") || ""
  );

  const [profilePhone, setProfilePhone] = useState(
    localStorage.getItem("profilePhone") || ""
  );

  const [profileCity, setProfileCity] = useState(
    localStorage.getItem("profileCity") || ""
  );

  useEffect(() => {
    localStorage.setItem(
      "stayfinderTheme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const toggleFavorite = (hostelId) => {
    const updatedFavorites = favorites.includes(hostelId)
      ? favorites.filter((id) => id !== hostelId)
      : [...favorites, hostelId];

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "stayfinderFavorites",
      JSON.stringify(updatedFavorites)
    );
  };

  const addReview = (hostelId, rating, comment) => {
    const newReview = {
      id: Date.now(),
      hostelId,
      rating,
      comment,
    };

    const updatedReviews = [...hostelReviews, newReview];

    setHostelReviews(updatedReviews);

    localStorage.setItem(
      "stayfinderReviews",
      JSON.stringify(updatedReviews)
    );

    setSelectedReviewHostel(null);
  };

  const getAverageRating = (hostelId) => {
    const reviews = hostelReviews.filter(
      (review) => review.hostelId === hostelId
    );

    if (reviews.length === 0) return 0;

    const totalRating = reviews.reduce(
      (sum, review) => sum + Number(review.rating),
      0
    );

    return (totalRating / reviews.length).toFixed(1);
  };

  const filteredHostels = hostelList
    .filter((hostel) => {
      return (
        hostel.city.toLowerCase().includes(city.toLowerCase()) &&
        hostel.name.toLowerCase().includes(search.toLowerCase()) &&
        (type === "All" || hostel.type === type) &&
        Number(hostel.price) <= maxPrice &&
        (availabilityFilter === "all" ||
          hostel.availability === availabilityFilter)
      );
    })
    .sort((a, b) => {
      if (sortOrder === "low-high") {
        return Number(a.price) - Number(b.price);
      }

      if (sortOrder === "high-low") {
        return Number(b.price) - Number(a.price);
      }

      return 0;
    });

  const closeDetails = () => {
    setSelectedHostel(null);
  };

  const handleBooking = () => {
    if (!studentName || !checkInDate || !roomType) {
      alert("Please fill all booking details!");
      return;
    }

    setBookings((prevBookings) => [
      ...prevBookings,
      {
        id: Date.now(),
        studentName: studentName,
        hostelName: selectedHostel.name,
        checkInDate: checkInDate,
        roomType: roomType,
        status: "Pending",
      },
    ]);

    alert(
      `Booking Request Submitted!\n
    Student: ${studentName}
    Hostel: ${selectedHostel.name}
    Check-in: ${checkInDate}
    Room: ${roomType}`
    );

    setShowBooking(false);
    setSelectedHostel(null);
    setStudentName("");
    setCheckInDate("");
    setRoomType("");
  };

  const cancelBooking = (id) => {
    const updatedBookings = bookings.filter(
      (booking) => booking.id !== id
    );

    setBookings(updatedBookings);
  };
  

  if (authLoading) {
    return <h2>Loading StayFinder India...</h2>;
  }

  return (
    <>
          {showLogin && (
        <div className="modal-overlay">
          <div className="hostel-modal">
            <button
              className="modal-close"
              onClick={() => {
                setShowLogin(false);
                setShowSignup(true);
              }}
            >
              ×
            </button>

            <div className="modal-info">
              <h2>Welcome Back!</h2>
              <p>Login to your StayFinder account</p>

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />

              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />

              <button
                className="view-btn"
                onClick={async () => {
                  if (!loginEmail || !loginPassword) {
                    alert("Please enter email and password!");
                    return;
                  }

                  try {
                    await signInWithEmailAndPassword(
                      auth,
                      loginEmail,
                      loginPassword
                    );

                    alert("Login successful!");

                    setShowLogin(false);
                    setShowBooking(true);
                    setLoginEmail("");
                    setLoginPassword("");
                  } catch (error) {
                    alert("Login failed. Please check your email and password.");
                  }
                }}
              >
                Login
              </button>

              <p className="auth-switch">
                Don't have an account?{" "}
                <button
                  onClick={() => {
                    setShowLogin(false);
                    setShowSignup(true);
                  }}
                >
                  Sign Up
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
      {showSignup && (
        <div className="modal-overlay">
          <div className="hostel-modal">
            <button
              className="modal-close"
              onClick={() => {
                setShowSignup(false);
                setShowLogin(true);
              }}
            >
              ×
            </button>

            <div className="modal-info">
              <h2>Create Account</h2>
              <p>Join StayFinder India today!</p>

             <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
              />

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
              />

              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
              />

              <button
                className="view-btn"
                onClick={async () => {
                  if (!signupName || !signupEmail || !signupPassword) {
                    alert("Please fill all fields!");
                    return;
                  }

                  if (signupPassword.length < 8) {
                    alert("Password must be at least 8 characters!");
                    return;
                  }

                  try {
                    const userCredential = await createUserWithEmailAndPassword(
                      auth,
                      signupEmail,
                      signupPassword
                    );

                    await updateProfile(userCredential.user, {
                      displayName: signupName
                    });

                    alert("Account created successfully!");

                    setShowSignup(false);
                    setShowBooking(true);
                    setSignupName("");
                    setSignupEmail("");
                    setSignupPassword("");
                  } catch (error) {
                    alert(error.message);
                  }
                }}
              >
                Create Account
              </button>

              <p className="auth-switch">
                Already have an account?{" "}
                <button
                  onClick={() => {
                    setShowSignup(false);
                    setShowLogin(true);
                  }}
                >
                  Login
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
      {showProfile && (
        <div className="modal-overlay">
          <div className="hostel-modal">
            <button
              className="modal-close"
              onClick={() => setShowProfile(false)}
            >
              ×
            </button>

            <div className="modal-info">
              <h2>My Profile</h2>
              <p>Manage your student details</p>

              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
              />

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={profileEmail}
                onChange={(e) => setProfileEmail(e.target.value)}
              />

              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter phone number"
                value={profilePhone}
                onChange={(e) => setProfilePhone(e.target.value)}
              />

              <label>City</label>
              <input
                type="text"
                placeholder="Enter your city"
                value={profileCity}
                onChange={(e) => setProfileCity(e.target.value)}
              />

              <button
                className="view-btn"
                onClick={() => {
                  if (!profileName || !profileEmail || !profilePhone || !profileCity) {
                    alert("Please fill all profile details!");
                    return;
                  }

                  localStorage.setItem("profileName", profileName);
                  localStorage.setItem("profileEmail", profileEmail);
                  localStorage.setItem("profilePhone", profilePhone);
                  localStorage.setItem("profileCity", profileCity);

                  alert("Profile details saved successfully!");
                  setShowProfile(false);
                }}
              >
                Save Profile
              </button>
            </div>
          </div>
        </div>
      )}
    <div className={darkMode ? "app dark-mode" : "app"}>
      {selectedHostel && !showLogin && !showSignup && !showBooking && (
        <div className="modal-overlay">
          <div className="hostel-modal">
            <button
              className="modal-close"
              onClick={closeDetails}
            >
              ×
            </button>

            <div className="hostel-gallery">
              <img
                className="main-gallery-image"
                src={selectedImage || selectedHostel.image}
                alt={selectedHostel.name}
              />

              <div className="gallery-thumbnails">
                {selectedHostel.images?.map((photo, index) => (
                  <img
                    key={index}
                    src={photo}
                    alt={`Hostel photo ${index + 1}`}
                    onClick={() => setSelectedImage(photo)}
                    className={
                      selectedImage === photo ? "active-thumbnail" : ""
                    }
                  />
                ))}
              </div>
            </div>

            <div className="modal-info">
              <h2>{selectedHostel.name}</h2>

              <p>📍 {selectedHostel.city}</p>
              <p>📌 {selectedHostel.address || selectedHostel.location}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  selectedHostel.address ||
                  `${selectedHostel.location}, ${selectedHostel.city}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="map-link"
              >
                📍 View Location on Google Maps
              </a>

              <p>🏠 {selectedHostel.type}</p>

              <div className="facilities">
                <h3>Facilities Available</h3>

                {selectedHostel.facilities?.map((facility, index) => (
                  <span key={index} className="facility-tag">
                    {facility}
                  </span>
                ))}
              </div>

              <div className="facilities">
                <h3>Available Room Types</h3>

                {selectedHostel.roomTypes?.map((room, index) => (
                  <span key={index} className="facility-tag">
                    {room}
                  </span>
                ))}
              </div>

              <h3>
                ₹{selectedHostel.price.toLocaleString("en-IN")} / month
              </h3>

              <p>⭐ {selectedHostel.rating}</p>
              <div className="facilities">
                <h3>⭐ Customer Reviews</h3>

                {hostelReviews.filter(
                  (review) => review.hostelId === selectedHostel.id
                ).length === 0 ? (
                  <p>No reviews available yet.</p>
                ) : (
                  hostelReviews
                    .filter((review) => review.hostelId === selectedHostel.id)
                    .map((review) => (
                      <div key={review.id} className="review-item">
                        <p>{"⭐".repeat(review.rating)}</p>
                        <p>{review.comment}</p>
                      </div>
                    ))
                )}
              </div>

              <button
  className="view-btn"
  onClick={() => alert("Contact feature will be available soon!")}
>
  Contact Owner
</button>

              {selectedHostel.availability === "Full" ? (
                <button className="view-btn" disabled>
                  Hostel Full
                </button>
              ) : (
                <button
                  className="view-btn"
                  onClick={() => {
                    if (currentUser) {
                      setShowBooking(true);
                    } else {
                      setShowLogin(true);
                    }
                  }}
                >
                  Book Now
                </button>
              )}

              {selectedHostel.ownerPhone && (
                <a
                  href={`tel:${selectedHostel.ownerPhone}`}
                  className="contact-owner-btn"
                >
                  📞 Contact Owner
                </a>
              )}

              {selectedHostel.ownerPhone && (
                <a
                  href={`https://wa.me/${selectedHostel.ownerPhone.replace(/\D/g, "")}?text=${encodeURIComponent(
                    `Hello, I am interested in ${selectedHostel.name}. Please share more details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-btn"
                >
                  💬 WhatsApp Owner
                </a>
              )}

              <button onClick={closeDetails}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showBooking && selectedHostel && (
        <div className="modal-overlay">
          <div className="hostel-modal">
            <button
              className="modal-close"
              onClick={() => setShowBooking(false)}
            >
              ×
            </button>

            <div className="modal-info">
              <h2>Book Your Stay</h2>
              <p>{selectedHostel.name}</p>

              <label>Student Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
              />

              <label>Check-in Date</label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
              />

              <label>Room Type</label>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
              >
                <option value="">Select Room Type</option>

                {selectedHostel.roomTypes?.map((room, index) => (
                  <option key={index} value={room}>
                    {room}
                  </option>
                ))}
              </select>

              <button
                className="view-btn"
                onClick={handleBooking}
              >
                Submit Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {showMyBookings && (
        <div className="modal-overlay">
          <div className="hostel-modal">
            <button
              className="modal-close"
              onClick={() => setShowMyBookings(false)}
            >
              ×
            </button>

            <div className="modal-info">
              <h2>🎓 Student Dashboard</h2>
              <p>Welcome to your personal dashboard!</p>

              <div className="student-dashboard-stats">
                <div className="student-stat-card">
                  <h3>{bookings.length}</h3>
                  <p>Total Bookings</p>
                </div>

                <div className="student-stat-card">
                  <h3>
                    {bookings.filter(
                      (booking) => booking.status === "Approved"
                    ).length}
                  </h3>
                  <p>Approved</p>
                </div>

                <div className="student-stat-card">
                  <h3>
                    {bookings.filter(
                      (booking) => booking.status === "Pending"
                    ).length}
                  </h3>
                  <p>Pending</p>
                </div>
              </div>

              <div className="student-profile-section">
                <h3>My Profile</h3>

                <p>
                  Name: {profileName || "Not added"}
                </p>

                <p>
                  Email: {profileEmail || "Not added"}
                </p>

                <p>
                  City: {profileCity || "Not added"}
                </p>

                <button
                  className="view-btn"
                  onClick={() => {
                    setShowMyBookings(false);
                    setShowProfile(true);
                  }}
                >
                  Edit My Profile
                </button>
              </div>

              <h3>My Bookings</h3>

              {bookings.length === 0 ? (
                <p>No bookings found.</p>
              ) : (
                bookings.map((booking) => (
                  <div key={booking.id} className="booking-card">
                    <h3>{booking.hostelName}</h3>
                    <p>Student: {booking.studentName}</p>
                    <p>Check-in: {booking.checkInDate}</p>
                    <p>Room: {booking.roomType}</p>
                    <p>
                      Status: <strong>{booking.status}</strong>
                    </p>

                    {booking.status === "Pending" && (
                      <button
                        className="view-btn"
                        onClick={() => cancelBooking(booking.id)}
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {showFavorites && (
        <div className="modal-overlay">
          <div className="hostel-modal">
            <button
              className="modal-close"
              onClick={() => setShowFavorites(false)}
            >
              ×
            </button>

            <h2>❤️ My Favorite Hostels</h2>

            {hostelList.filter((hostel) =>
              favorites.includes(hostel.id)
            ).length === 0 ? (
              <p>No favorite hostels added yet.</p>
            ) : (
              hostelList
                .filter((hostel) => favorites.includes(hostel.id))
                .map((hostel) => (
                  <div key={hostel.id} className="favorite-item">
                    <h3>{hostel.name}</h3>
                    <p>📍 {hostel.location}</p>
                    <p>₹{hostel.price.toLocaleString("en-IN")} / month</p>

                    <button
                      className="favorite-btn"
                      onClick={() => toggleFavorite(hostel.id)}
                    >
                      ❤️ Remove Favorite
                    </button>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

      {selectedReviewHostel && (
        <div className="modal-overlay">
          <div className="hostel-modal">
            <button
              className="modal-close"
              onClick={() => setSelectedReviewHostel(null)}
            >
              ×
            </button>

            <h2>⭐ Write a Review</h2>
            <h3>{selectedReviewHostel.name}</h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const rating = Number(e.target.rating.value);
                const comment = e.target.comment.value.trim();

                if (!comment) return;

                addReview(selectedReviewHostel.id, rating, comment);
              }}
            >
              <label>Your Rating</label>

              <select name="rating" required defaultValue="5">
                <option value="5">⭐⭐⭐⭐⭐ - Excellent</option>
                <option value="4">⭐⭐⭐⭐ - Very Good</option>
                <option value="3">⭐⭐⭐ - Good</option>
                <option value="2">⭐⭐ - Average</option>
                <option value="1">⭐ - Poor</option>
              </select>

              <label>Your Review</label>

              <textarea
                name="comment"
                placeholder="Write your experience..."
                required
              />

              <button type="submit" className="search-btn">
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Owner Dashboard */}
      {showOwnerDashboard && (
        <div className="modal-overlay">
          <div className="hostel-modal">
            <button
              className="modal-close"
              onClick={() => setShowOwnerDashboard(false)}
            >
              ×
            </button>

            <div className="modal-info">
              <h2>🏠 Owner Dashboard</h2>
              <p>Welcome to StayFinder India Owner Panel!</p>

              <h3>Manage Your Properties</h3>

              <p>Total Properties: {hostelList.length}</p>

              <button
                className="view-btn"
                onClick={() => setShowAddHostel(true)}
              >
                + Add New Hostel
              </button>

              <div className="owner-properties">
                {hostelList.map((hostel) => (
                  <div className="owner-property-card" key={hostel.id}>
                    <img
                      src={hostel.image}
                      alt={hostel.name}
                      className="owner-property-image"
                    />
                    <h4>{hostel.name}</h4>
                    <p>📍 {hostel.location}</p>
                    <p>₹{hostel.price.toLocaleString("en-IN")} / month</p>
                    <p>{hostel.type}</p>
                    <button
                      className="view-btn"
                      onClick={() => {
                        setSelectedImage("");
                        setShowOwnerDashboard(false);
                        setSelectedHostel(hostel);
                      }}
                    >
                      View Details
                    </button>
                    <button
                      className="view-btn"
                      onClick={() => {
                        setEditingHostel({ ...hostel });
                        setShowOwnerDashboard(false);
                        setShowEditHostel(true);
                      }}
                    >
                      Edit Hostel
                    </button>
                    <button
                      className="delete-hostel-btn"
                      onClick={() => {
                        const confirmDelete = window.confirm(
                          "Are you sure you want to delete this hostel?"
                        );

                        if (confirmDelete) {
                          setHostelList((previousHostels) =>
                            previousHostels.filter(
                              (item) => item.id !== hostel.id
                            )
                          );
                        }
                      }}
                    >
                      Delete Hostel
                    </button>
                  </div>
                ))}
              </div>

              <h3>Booking Requests</h3>

              <p>Total Bookings: {bookings.length}</p>

              <div className="owner-bookings">
                {bookings.length === 0 ? (
                  <p>No booking requests yet.</p>
                ) : (
                  bookings.map((booking) => (
                    <div className="owner-booking-card" key={booking.id}>
                      <h4>{booking.studentName}</h4>

                      <p>🏠 Hostel: {booking.hostelName}</p>
                      <p>📅 Check-in: {booking.checkInDate}</p>
                      <p>🛏️ Room: {booking.roomType}</p>

                      <p>
                        Status: <strong>{booking.status}</strong>
                      </p>

                      <div className="booking-actions">
                        <button
                          className="approve-btn"
                          onClick={() => {
                            setBookings((previousBookings) =>
                              previousBookings.map((item) =>
                                item.id === booking.id
                                  ? { ...item, status: "Approved" }
                                  : item
                              )
                            );
                          }}
                        >
                          Approve
                        </button>

                        <button
                          className="reject-btn"
                          onClick={() => {
                            setBookings((previousBookings) =>
                              previousBookings.map((item) =>
                                item.id === booking.id
                                  ? { ...item, status: "Rejected" }
                                  : item
                              )
                            );
                          }}
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add New Hostel Form */}
      {showAddHostel && (
        <div className="modal-overlay">
          <div className="hostel-modal">
            <button
              className="modal-close"
              onClick={() => setShowAddHostel(false)}
            >
              ×
            </button>

            <div className="modal-info">
              <h2>Add New Hostel</h2>
              <p>Enter your property details</p>

              <label>Hostel Name</label>
              <input
                type="text"
                placeholder="Enter hostel name"
                value={newHostel.name}
                onChange={(e) =>
                  setNewHostel({ ...newHostel, name: e.target.value })
                }
              />

              <label>City</label>
              <input
                type="text"
                placeholder="Enter city"
                value={newHostel.city}
                onChange={(e) =>
                  setNewHostel({ ...newHostel, city: e.target.value })
                }
              />

              <label>Location</label>
              <input
                type="text"
                placeholder="Enter location"
                value={newHostel.location}
                onChange={(e) =>
                  setNewHostel({ ...newHostel, location: e.target.value })
                }
              />

              <label>Owner Phone Number</label>
              <input
                type="tel"
                placeholder="Enter 10-digit phone number"
                value={newHostel.ownerPhone || ""}
                onChange={(e) =>
                  setNewHostel({
                    ...newHostel,
                    ownerPhone: e.target.value
                  })
                }
              />

              <label>Monthly Price</label>
              <input
                type="number"
                placeholder="Enter monthly price"
                value={newHostel.price}
                onChange={(e) =>
                  setNewHostel({ ...newHostel, price: e.target.value })
                }
              />

              <label>Hostel Type</label>
              <select
                value={newHostel.type}
                onChange={(e) =>
                  setNewHostel({ ...newHostel, type: e.target.value })
                }
              >
                <option value="Boys Hostel">Boys Hostel</option>
                <option value="Girls Hostel">Girls Hostel</option>
                <option value="Co-living">Co-living</option>
              </select>

              <label>Hostel Image URL</label>
              <input
                type="url"
                placeholder="Paste image URL"
                value={newHostel.image}
                onChange={(e) =>
                  setNewHostel({ ...newHostel, image: e.target.value })
                }
              />

              <button
                className="view-btn"
                onClick={() => {
                  if (
                    !newHostel.name.trim() ||
                    !newHostel.city.trim() ||
                    !newHostel.location.trim() ||
                    (newHostel.ownerPhone &&
                      !/^[0-9]{10}$/.test(newHostel.ownerPhone.trim())) ||
                    !newHostel.price ||
                    Number(newHostel.price) <= 0 ||
                    !newHostel.image.trim()
                  ) {
                    alert("Please enter all hostel details correctly!");
                    return;
                  }

                  const hostelToAdd = {
                    id: Date.now(),
                    name: newHostel.name.trim(),
                    city: newHostel.city.trim(),
                    location: newHostel.location.trim(),
                    ownerPhone: (newHostel.ownerPhone || "").trim(),
                    availability: "Available",
                    price: Number(newHostel.price),
                    type: newHostel.type,
                    rating: 0,
                    facilities: [],
                    roomTypes: [
                      "Single Sharing",
                      "Double Sharing",
                      "Triple Sharing",
                    ],
                    image: newHostel.image.trim(),
                    images: [newHostel.image.trim()],
                  };

                  setHostelList((previousHostels) => [
                    ...previousHostels,
                    hostelToAdd,
                  ]);

                  setNewHostel({
                    name: "",
                    city: "",
                    location: "",
                    ownerPhone: "",
                    price: "",
                    type: "Boys Hostel",
                    image: "",
                  });

                  setShowAddHostel(false);
                  setShowOwnerDashboard(false);

                  alert("Hostel added successfully!");
                }}
              >
                Submit Hostel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Hostel Form */}
      {showEditHostel && editingHostel && (
        <div className="modal-overlay">
          <div className="hostel-modal">
            <button
              className="modal-close"
              onClick={() => setShowEditHostel(false)}
            >
              ×
            </button>

            <div className="modal-info">
              <h2>Edit Hostel</h2>
              <p>Update your hostel details</p>

              <label>Hostel Name</label>
              <input
                type="text"
                value={editingHostel.name}
                onChange={(e) =>
                  setEditingHostel({
                    ...editingHostel,
                    name: e.target.value,
                  })
                }
              />

              <label>City</label>
              <input
                type="text"
                value={editingHostel.city}
                onChange={(e) =>
                  setEditingHostel({
                    ...editingHostel,
                    city: e.target.value,
                  })
                }
              />

              <label>Location</label>
              <input
                type="text"
                value={editingHostel.location}
                onChange={(e) =>
                  setEditingHostel({
                    ...editingHostel,
                    location: e.target.value,
                  })
                }
              />

              <label>Monthly Price</label>
              <input
                type="number"
                value={editingHostel.price}
                onChange={(e) =>
                  setEditingHostel({
                    ...editingHostel,
                    price: e.target.value,
                  })
                }
              />

              <label>Hostel Availability</label>

              <select
                value={editingHostel.availability || "Available"}
                onChange={(e) =>
                  setEditingHostel({
                    ...editingHostel,
                    availability: e.target.value,
                  })
                }
              >
                <option value="Available">Available</option>
                <option value="Full">Full</option>
              </select>

              <label>Hostel Type</label>
              <select
                value={editingHostel.type}
                onChange={(e) =>
                  setEditingHostel({
                    ...editingHostel,
                    type: e.target.value,
                  })
                }
              >
                <option value="Boys Hostel">Boys Hostel</option>
                <option value="Girls Hostel">Girls Hostel</option>
                <option value="Co-living">Co-living</option>
              </select>

              <label>Hostel Image URL</label>
              <input
                type="url"
                value={editingHostel.image}
                onChange={(e) =>
                  setEditingHostel({
                    ...editingHostel,
                    image: e.target.value,
                  })
                }
              />

              <button
                className="view-btn"
                onClick={() => {
                  if (
                    !editingHostel.name.trim() ||
                    !editingHostel.city.trim() ||
                    !editingHostel.location.trim() ||
                    !editingHostel.price ||
                    Number(editingHostel.price) <= 0 ||
                    !editingHostel.image.trim()
                  ) {
                    alert("Please fill all details correctly!");
                    return;
                  }

                  setHostelList((previousHostels) =>
                    previousHostels.map((item) =>
                      item.id === editingHostel.id
                        ? {
                            ...editingHostel,
                            price: Number(editingHostel.price),
                            images: [
                              editingHostel.image.trim(),
                              ...(item.images || []).slice(1),
                            ],
                            image: editingHostel.image.trim(),
                          }
                        : item
                    )
                  );

                  setShowEditHostel(false);
                  setEditingHostel(null);
                  alert("Hostel updated successfully!");
                }}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">⌂</span>
          StayFinder<span>India.</span>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#hostels" onClick={() => setMenuOpen(false)}>
            Find Hostels
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About Us
          </a>
        </div>

        <div className={menuOpen ? "nav-buttons active" : "nav-buttons"}>
          <button
            className="my-bookings-btn"
            onClick={() => {
              setDarkMode(!darkMode);
              setMenuOpen(false);
            }}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

          <button
            className="my-bookings-btn"
            onClick={() => {
              setShowOwnerDashboard(true);
              setMenuOpen(false);
            }}
          >
            🏠 Owner Dashboard
          </button>

          <button
            className="my-bookings-btn"
            onClick={() => {
              setShowMyBookings(true);
              setMenuOpen(false);
            }}
          >
            My Bookings
          </button>

          <button
            className="my-bookings-btn"
            onClick={() => {
              setShowFavorites(true);
              setMenuOpen(false);
            }}
          >
            ❤️ My Favorites ({favorites.length})
          </button>

          <button
            className="my-bookings-btn"
            onClick={() => {
              setShowMyBookings(true);
              setMenuOpen(false);
            }}
          >
            🎓 Student Dashboard
          </button>

          <button
            className="my-bookings-btn"
            onClick={() => {
              setShowProfile(true);
              setMenuOpen(false);
            }}
          >
            My Profile
          </button>

          <button
            className="my-bookings-btn"
            onClick={async () => {
              try {
                await signOut(auth);
                setShowLogin(true);
                setShowSignup(false);
                setMenuOpen(false);
              } catch (error) {
                alert("Logout failed. Please try again.");
              }
            }}
          >
            Logout
          </button>

          <button
            className="login-btn"
            onClick={() => {
              setShowLogin(true);
              setShowSignup(false);
              setMenuOpen(false);
            }}
          >
            Login
          </button>

          <button
            className="signup-btn"
            onClick={() => {
              setShowSignup(true);
              setShowLogin(false);
              setMenuOpen(false);
            }}
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            FIND YOUR PERFECT STAY
          </span>

          <h1>
            Find Your Perfect
            <br />
            <span>Home Away From Home.</span>
          </h1>

          <p>
            Discover comfortable hostels and PGs across India.
            Your perfect student accommodation is just one search away.
          </p>

          <div className="search-box">
            <div className="search-field">
              <label>LOCATION</label>
              <input
                type="text"
                placeholder="Enter city name"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <div className="search-field">
              <label>HOSTEL NAME</label>
              <input
                type="text"
                placeholder="Search hostel"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

<div className="search-field">
  <label>HOSTEL TYPE</label>

  <select
    value={type}
    onChange={(e) => setType(e.target.value)}
  >
    <option value="All">All Hostels</option>
    <option value="Boys Hostel">Boys Hostel</option>
    <option value="Girls Hostel">Girls Hostel</option>
    <option value="Co-living">Co-living</option>
  </select>
</div>

<div className="search-field price-filter">
  <label>MAXIMUM MONTHLY BUDGET</label>

  <input
    type="range"
    min="1000"
    max="20000"
    step="500"
    value={maxPrice}
    onChange={(e) => setMaxPrice(Number(e.target.value))}
  />

  <strong>₹{maxPrice.toLocaleString("en-IN")}</strong>
</div>

            <button
              className="search-btn"
              onClick={() =>
                document.getElementById("hostels").scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Search Stay
            </button>

            <button
              className="clear-search-btn"
              onClick={() => {
                setCity("");
                setSearch("");
                setType("All");
                setMaxPrice(20000);
              }}
            >
              Clear Search
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <h3>500+</h3>
              <p>Properties</p>
            </div>
            <div>
              <h3>100+</h3>
              <p>Cities</p>
            </div>
            <div>
              <h3>10K+</h3>
              <p>Happy Students</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hostel Listings */}
      <section className="hostel-section" id="hostels">
        <div className="section-heading">
          <div>
            <span className="section-tag">EXPLORE STAYS</span>
            <h2>Popular Hostels & PGs</h2>
            <p>Find a place that feels like home.</p>
          </div>
        </div>

        <p className="results-count">
          {filteredHostels.length} Hostels Found
        </p>

        <div className="sort-container">
          <label>Sort By:</label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="default">Recommended</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
          <label>Availability:</label>
          <select
            value={availabilityFilter}
            onChange={(e) => setAvailabilityFilter(e.target.value)}
          >
            <option value="all">All Hostels</option>
            <option value="Available">Available Only</option>
            <option value="Full">Full Only</option>
          </select>
        </div>

        <div className="hostel-grid">
          {filteredHostels.length > 0 ? (
            filteredHostels.map((hostel) => (
              <div className="hostel-card" key={hostel.id}>
                <img src={hostel.image} alt={hostel.name} />

                <div className="hostel-info">
                  <div className="card-top">
                    <span className="hostel-type">
                      {hostel.type}
                    </span>
                    <span className="rating">
                      ★ {getAverageRating(hostel.id) || hostel.rating}
                      <small>
                        ({hostelReviews.filter(
                          (review) => review.hostelId === hostel.id
                        ).length} Reviews)
                      </small>
                    </span>
                  </div>

                  <button
                    className="favorite-btn"
                    onClick={() => toggleFavorite(hostel.id)}
                  >
                    {favorites.includes(hostel.id) ? "❤️" : "🤍"}
                  </button>

                  <h3>{hostel.name}</h3>

                  <span
                    className={`availability-badge ${
                      hostel.availability === "Full" ? "full" : "available"
                    }`}
                  >
                    {hostel.availability || "Available"}
                  </span>

                  <div className="hostel-reviews">
                    {hostelReviews
                      .filter((review) => review.hostelId === hostel.id)
                      .map((review) => (
                        <div key={review.id} className="review-item">
                          <p>{"⭐".repeat(review.rating)}</p>
                          <p>{review.comment}</p>
                        </div>
                      ))}
                  </div>

                  <button
                    className="review-btn"
                    onClick={() => setSelectedReviewHostel(hostel)}
                  >
                    ⭐ Write a Review
                  </button>

                  <p className="location">
                    📍 {hostel.location}
                  </p>

                  <div className="card-bottom">
                    <div>
                      <strong className="price">
                        ₹{hostel.price.toLocaleString("en-IN")}
                      </strong>
                      <span>/ month</span>
                    </div>

                    <button
  className="view-btn"
  onClick={() => setSelectedHostel(hostel)}
>
  View Details
</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">
              No hostels found. Try another city or hostel name.
            </p>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <h2>Why Choose StayFinder India?</h2>
        <p>
          Find verified accommodation, explore new cities,
          and discover a comfortable place to stay.
        </p>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <div className="contact-heading">
          <span>GET IN TOUCH</span>
          <h2>Contact Us</h2>
          <p>
            Have questions about finding your perfect stay?
            We are here to help you.
          </p>
        </div>

        <form
          className="contact-form"
          action="https://formspree.io/f/xvkrqzlo"
          method="POST"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            placeholder="Write your message..."
            rows="5"
            required
          ></textarea>

          <input
            type="hidden"
            name="_subject"
            value="New StayFinder India Support Message"
          />

          <button className="view-btn" type="submit">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>StayFinder India.</h2>
        <p>Find your stay. Feel at home.</p>
        <p>© 2026 StayFinder India. All rights reserved.</p>

        <p>
          Created by <strong>Amit Kumar Patel</strong>
        </p>

        <p>
          Support:{" "}
          <a href="mailto:support.stayfinderindia@gmail.com">
            support.stayfinderindia@gmail.com
          </a>
        </p>
      </footer>

    </div>
    </>
  );
}

export default App;
