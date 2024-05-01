import {
  Heading,
  Text,
  VStack,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Button,
} from "@chakra-ui/react";
import Layout from "../components/layout";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import styles from "../styles/Results.module.css";
import Navbar from "../components/navbar";
import Pagination from "../components/Pagination";
import { paginate } from "../components/paginate";
import { useSelector } from "react-redux";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { setTourData } from "../tourSlice";
import { setAccommodationData } from "../accommodationSlice";
import { setTransportData } from "../transportSlice";
import { setTourPackageBudget } from "../budgetSlice";
import {
  Box,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  SliderMark,
  Tooltip,
} from "@chakra-ui/react";
import { useRouter } from "next/router";

export default function Results({
  tourPackagesData,
  accommodationsData,
  transportsData,
  restaurantsData,
}) {
  const [tourPackagesPrice, setTourPackagesPrice] = useState(400);
  const [accommodationsPrice, setAccommodationsPrice] = useState(400);
  const [restaurantsPrice, setRestaurantsPrice] = useState(50);
  const [transportsPrice, setTransportsPrice] = useState(30);
  const [showTooltip, setShowTooltip] = useState(false);
  const [ratings, setRatings] = useState([]);
  const labelStyles = {
    mt: "2",
    ml: "-2.5",
    fontSize: "sm",
  };

  const dispatch = useDispatch();
  //getting budget from redux store
  const tourPackageBudget = useSelector((s) => s.budget.tourPackageBudget);
  const accommodationBudget = useSelector((s) => s.budget.accommodationBudget);
  const restaurantBudget = useSelector((s) => s.budget.restaurantBudget);
  const transportBudget = useSelector((s) => s.budget.transportBudget);
  const router = useRouter();
  const { name, type, service, search } = router.query;
  const [tabIndex, setTabIndex] = useState();

  const [tpData, setTpData] = useState(tourPackagesData);
  const [aData, setAData] = useState();
  const [tData, setTData] = useState();
  const [rData, setRData] = useState();
  const [isTourPackageVisible, setIsTourPackageVisible] = useState(true);
  const [isAccommodationVisible, setIsAccommodationVisible] = useState(true);
  const [isTransportVisible, setIsTransportVisible] = useState(true);
  const [isRestaurantVisible, setIsRestaurantVisible] = useState(true);
  const [selectedDepartureCity, setSelectedDepartureCity] =
    useState("Select City...");
  const [selectedDestinationCity, setSelectedDestinationCity] =
    useState("Select City...");
  const [location, setLocation] = useState("Select City...");
  const [selectedTransportType, setSelectedTransportType] = useState(
    "Select Transport..."
  );
  // pages
  const [tourPackagePage, setTourPackagePage] = useState(1);
  const [restaurantPage, setRestaurantPage] = useState(1);
  const [transportPage, setTransportPage] = useState(1);
  const [accommodationPage, setAccommodationPage] = useState(1);
  const pageSize = 10;
  //data of services and dividing them into pages
  const [tourPackages, setTourPackages] = useState(
    paginate(tourPackagesData, tourPackagePage, pageSize)
  );
  const [restaurants, setRestaurants] = useState(
    paginate(restaurantsData, restaurantPage, pageSize)
  );
  const [transports, setTransports] = useState(
    paginate(transportsData, transportPage, pageSize)
  );
  const [accommodations, setAccommodations] = useState(
    paginate(accommodationsData, accommodationPage, pageSize)
  );

  // // applying tour packages price filter
  // useEffect(() => {
  //   const filteredTourPackages = tourPackagesData.filter(
  //     (d) => d.price <= tourPackagesPrice
  //   );
  //   setTpData(filteredTourPackages);
  //   setTourPackages(paginate(filteredTourPackages, tourPackagePage, pageSize));
  // }, [tourPackagesPrice]);

  // // applying accommodations price filter
  // useEffect(() => {
  //   const filteredAccommodations = accommodationsData.filter(
  //     (d) => d.hotelRoomExpensePerPerson <= accommodationsPrice
  //   );
  //   setAData(filteredAccommodations);
  //   setAccommodations(
  //     paginate(filteredAccommodations, accommodationPage, pageSize)
  //   );
  // }, [accommodationsPrice]);

  // // applying transports price filter
  // useEffect(() => {
  //   const filteredTransports = transportsData.filter(
  //     (d) => d.seatPricePerPerson <= transportsPrice
  //   );
  //   setTData(filteredTransports);
  //   setTransports(paginate(filteredTransports, transportPage, pageSize));
  // }, [transportsPrice]);

  // // applying restaurants price filter
  // useEffect(() => {
  //   const filteredRestaurants = restaurantsData.filter(
  //     (d) => d.averageFoodRate <= restaurantsPrice
  //   );
  //   setRData(filteredRestaurants);
  //   setRestaurants(paginate(filteredRestaurants, restaurantPage, pageSize));
  // }, [restaurantsPrice]);

  // // useEffect for managing filters for tour packages
  // useEffect(() => {
  //   if (
  //     selectedDestinationCity !== "Select City..." &&
  //     selectedDepartureCity !== "Select City..." &&
  //     selectedTransportType !== "Select Transport..."
  //   ) {
  //     const filteredTourPackages = tourPackagesData.filter(
  //       (d) =>
  //         d.departureCity === selectedDepartureCity.toLowerCase() &&
  //         d.city === selectedDestinationCity.toLowerCase() &&
  //         d.transportType === selectedTransportType
  //     );
  //     setTpData(filteredTourPackages);
  //     setTourPackages(
  //       paginate(filteredTourPackages, tourPackagePage, pageSize)
  //     );
  //   } else if (
  //     selectedDepartureCity !== "Select City..." &&
  //     selectedDestinationCity !== "Select City..."
  //   ) {
  //     const filteredTourPackages = tourPackagesData.filter(
  //       (d) =>
  //         d.departureCity === selectedDepartureCity.toLowerCase() &&
  //         d.city === selectedDestinationCity.toLowerCase()
  //     );
  //     setTpData(filteredTourPackages);
  //     setTourPackages(
  //       paginate(filteredTourPackages, tourPackagePage, pageSize)
  //     );
  //   } else if (
  //     selectedDepartureCity !== "Select City..." &&
  //     selectedTransportType !== "Select Transport..."
  //   ) {
  //     const filteredTourPackages = tourPackagesData.filter(
  //       (d) =>
  //         d.departureCity === selectedDepartureCity.toLowerCase() &&
  //         d.transportType === selectedTransportType
  //     );
  //     setTpData(filteredTourPackages);
  //     setTourPackages(
  //       paginate(filteredTourPackages, tourPackagePage, pageSize)
  //     );
  //   } else if (
  //     selectedDestinationCity !== "Select City..." &&
  //     selectedTransportType !== "Select Transport..."
  //   ) {
  //     const filteredTourPackages = tourPackagesData.filter(
  //       (d) =>
  //         d.city === selectedDestinationCity.toLowerCase() &&
  //         d.transportType === selectedTransportType
  //     );
  //     setTpData(filteredTourPackages);
  //     setTourPackages(
  //       paginate(filteredTourPackages, tourPackagePage, pageSize)
  //     );
  //   } else if (selectedDestinationCity !== "Select City...") {
  //     const filteredTourPackages = tourPackagesData.filter(
  //       (d) => d.city === selectedDestinationCity.toLowerCase()
  //     );
  //     setTpData(filteredTourPackages);
  //     setTourPackages(
  //       paginate(filteredTourPackages, tourPackagePage, pageSize)
  //     );
  //   } else if (selectedDepartureCity !== "Select City...") {
  //     const filteredTourPackages = tourPackagesData.filter(
  //       (d) => d.departureCity === selectedDepartureCity.toLowerCase()
  //     );
  //     setTpData(filteredTourPackages);
  //     setTourPackages(
  //       paginate(filteredTourPackages, tourPackagePage, pageSize)
  //     );
  //   } else if (selectedTransportType !== "Select Transport...") {
  //     const filteredTourPackages = tourPackagesData.filter(
  //       (d) => d.transportType === selectedTransportType
  //     );
  //     setTpData(filteredTourPackages);
  //     setTourPackages(
  //       paginate(filteredTourPackages, tourPackagePage, pageSize)
  //     );
  //   }
  // }, [selectedDepartureCity, selectedDestinationCity, selectedTransportType]);

  // // useEffect for filtering other than tour packages
  // useEffect(() => {
  //   if (location !== "Select City...") {
  //     const filteredAccommodations = accommodationsData.filter(
  //       (d) => d.city === location.toLowerCase()
  //     );
  //     setAData(filteredAccommodations);
  //     setAccommodations(
  //       paginate(filteredAccommodations, accommodationPage, pageSize)
  //     );

  //     const filteredTransports = transportsData.filter(
  //       (d) => d.city === location
  //     );
  //     setTData(filteredTransports);
  //     setTransports(paginate(filteredTransports, transportPage, pageSize));

  //     const filteredRestaurants = restaurantsData.filter(
  //       (d) => d.city === location
  //     );
  //     setRData(filteredRestaurants);
  //     setRestaurants(paginate(filteredRestaurants, restaurantPage, pageSize));
  //   }
  // }, [location]);

  // // useEffect for transports filtering
  // useEffect(() => {
  //   if (selectedTransportType !== "Select Transport...") {
  //     const filteredTransports = transportsData.filter(
  //       (d) => d.transportType === selectedTransportType
  //     );
  //     setTData(filteredTransports);
  //     setTransports(paginate(filteredTransports, transportPage, pageSize));
  //   }
  // }, [selectedTransportType]);

  // for destination city
  // useEffect(() => {
  //   if (
  //     selectedDestinationCity !== "Select City..." &&
  //     selectedDepartureCity !== "Select City..." &&
  //     selectedTransportType !== "Select Transport..."
  //   ) {
  //     const filteredTourPackages = tourPackagesData.filter(
  //       (d) =>
  //         d.departureCity === selectedDepartureCity.toLowerCase() &&
  //         d.city === selectedDestinationCity.toLowerCase() &&
  //         d.transportType !== "Select Transport..."
  //     );
  //     setTpData(filteredTourPackages);
  //     setTourPackages(
  //       paginate(filteredTourPackages, tourPackagePage, pageSize)
  //     );
  //   } else if (selectedDestinationCity !== "Select City...") {
  //     const filteredTourPackages = tourPackagesData.filter(
  //       (d) => d.city === selectedDestinationCity.toLowerCase()
  //     );
  //     setTpData(filteredTourPackages);
  //     setTourPackages(
  //       paginate(filteredTourPackages, tourPackagePage, pageSize)
  //     );
  //   }
  // }, [selectedDestinationCity]);

  // for transport
  // useEffect(() => {
  //   if (
  //     selectedDepartureCity !== "Select City..." &&
  //     selectedDestinationCity !== "Select City..." &&
  //     selectedTransportType !== "Select Transport..."
  //   ) {
  //     const filteredTourPackages = tourPackagesData.filter(
  //       (d) =>
  //         d.departureCity === selectedDepartureCity.toLowerCase() &&
  //         d.city === selectedDestinationCity.toLowerCase() &&
  //         d.transportType === selectedTransportType
  //     );
  //     setTpData(filteredTourPackages);
  //     setTourPackages(
  //       paginate(filteredTourPackages, tourPackagePage, pageSize)
  //     );
  //   } else if (setSelectedTransportType !== "Select Transport...") {
  //     const filteredTourPackages = tourPackagesData.filter(
  //       (d) => d.transportType === selectedTransportType
  //     );
  //     setTpData(filteredTourPackages);
  //     setTourPackages(
  //       paginate(filteredTourPackages, tourPackagePage, pageSize)
  //     );
  //   }
  // }, [selectedTransportType]);

  // //if no filter is selected
  // useEffect(() => {
  //   if (
  //     selectedDepartureCity === "Select City..." ||
  //     selectedDestinationCity === "Select City..." ||
  //     selectedTransportType === "Select Transport..."
  //   ) {
  //     setTpData(tourPackagesData);
  //     setTourPackages(paginate(tourPackagesData, tourPackagePage, pageSize));
  //     setTData(transportsData);
  //     setTransports(paginate(transportsData, transportPage, pageSize));
  //     setAData(accommodationsData);
  //     setAccommodations(
  //       paginate(accommodationsData, accommodationPage, pageSize)
  //     );
  //     setRData(restaurantsData);
  //     setRestaurants(paginate(restaurantsData, restaurantPage, pageSize));
  //   }
  // }, [selectedDepartureCity, selectedDestinationCity, selectedTransportType]);

  // //making call to python server for prediction results
  // //for restaurants
  // useEffect(() => {
  //   const sendDataToPythonBackend = async (newData) => {
  //     try {
  //       const response = await fetch("http://localhost:5006/predict", {
  //         // Use the Flask port
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           city: selectedDestinationCity,
  //           price: restaurantBudget,
  //         }),
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to send data to the Python backend");
  //       }

  //       const result = await response.json();
  //       console.log("Restaurants from the Python backend:", result);
  //       setRData(result);
  //       setRestaurants(paginate(result, restaurantPage, pageSize));
  //       // tourPackagesData = tourPackagesData.filter(
  //       //   (tp) => tp.price <= tourPackageBudget
  //       // );
  //       // Handle the predictions in your Node.js backend as needed
  //     } catch (error) {
  //       console.error("Error:", error.message);
  //     }
  //   };

  //   // Example usage
  //   const newTestData = {
  //     departureCity: 2,
  //     province: 2,
  //     city: 6,
  //     hotelRoomExpensePerPerson: 177.0,
  //     departureDate: 3,
  //     dinner: 43,
  //     transportType: 5,
  //   };
  //   selectedDestinationCity !== "Select City..." &&
  //     sendDataToPythonBackend(newTestData);
  // }, [selectedDestinationCity]);

  // useEffect(() => {
  //   const sendDataToPythonBackend = async (newData) => {
  //     try {
  //       const response = await fetch("http://localhost:5006/predict", {
  //         // Use the Flask port
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           city: selectedDepartureCity,
  //           price: restaurantBudget,
  //         }),
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to send data to the Python backend");
  //       }

  //       const result = await response.json();
  //       console.log("Restaurants from the Python backend:", result);
  //       setRData(result);
  //       setRestaurants(paginate(result, restaurantPage, pageSize));
  //       // tourPackagesData = tourPackagesData.filter(
  //       //   (tp) => tp.price <= tourPackageBudget
  //       // );
  //       // Handle the predictions in your Node.js backend as needed
  //     } catch (error) {
  //       console.error("Error:", error.message);
  //     }
  //   };

  //   // Example usage
  //   const newTestData = {
  //     departureCity: 2,
  //     province: 2,
  //     city: 6,
  //     hotelRoomExpensePerPerson: 177.0,
  //     departureDate: 3,
  //     dinner: 43,
  //     transportType: 5,
  //   };
  //   selectedDepartureCity !== "Select City..." &&
  //     sendDataToPythonBackend(newTestData);
  // }, [selectedDepartureCity]);

  // //for transports
  // useEffect(() => {
  //   const sendDataToPythonBackend = async (newData) => {
  //     try {
  //       const response = await fetch("http://localhost:5005/predict", {
  //         // Use the Flask port
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           transportType: selectedTransportType,
  //           price: transportBudget,
  //         }),
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to send data to the Python backend");
  //       }

  //       const result = await response.json();
  //       console.log("Transports from the Python backend:", result);
  //       setTData(result);
  //       setTransports(paginate(result, transportPage, pageSize));
  //       // tourPackagesData = tourPackagesData.filter(
  //       //   (tp) => tp.price <= tourPackageBudget
  //       // );
  //       // Handle the predictions in your Node.js backend as needed
  //     } catch (error) {
  //       console.error("Error:", error.message);
  //     }
  //   };

  //   // Example usage
  //   const newTestData = {
  //     departureCity: 2,
  //     province: 2,
  //     city: 6,
  //     hotelRoomExpensePerPerson: 177.0,
  //     departureDate: 3,
  //     dinner: 43,
  //     transportType: 5,
  //   };
  //   selectedTransportType !== "Select Transport..." &&
  //     sendDataToPythonBackend(newTestData);
  // }, [selectedTransportType]);

  // useEffect(() => {
  //   const sendDataToPythonBackend = async (newData) => {
  //     try {
  //       const response = await fetch("http://localhost:5004/predict", {
  //         // Use the Flask port
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           city: selectedDestinationCity,
  //           price: transportBudget,
  //         }),
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to send data to the Python backend");
  //       }

  //       const result = await response.json();
  //       console.log("Transports from the Python backend:", result);
  //       setTData(result);
  //       setTransports(paginate(result, transportPage, pageSize));
  //       // tourPackagesData = tourPackagesData.filter(
  //       //   (tp) => tp.price <= tourPackageBudget
  //       // );
  //       // Handle the predictions in your Node.js backend as needed
  //     } catch (error) {
  //       console.error("Error:", error.message);
  //     }
  //   };

  //   // Example usage
  //   const newTestData = {
  //     departureCity: 2,
  //     province: 2,
  //     city: 6,
  //     hotelRoomExpensePerPerson: 177.0,
  //     departureDate: 3,
  //     dinner: 43,
  //     transportType: 5,
  //   };
  //   selectedDestinationCity !== "Select City..." &&
  //     sendDataToPythonBackend(newTestData);
  // }, [selectedDestinationCity]);

  // useEffect(() => {
  //   const sendDataToPythonBackend = async (newData) => {
  //     try {
  //       const response = await fetch("http://localhost:5004/predict", {
  //         // Use the Flask port
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           city: selectedDepartureCity,
  //           price: transportBudget,
  //         }),
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to send data to the Python backend");
  //       }

  //       const result = await response.json();
  //       console.log("Transports from the Python backend:", result);
  //       setTData(result);
  //       setTransports(paginate(result, transportPage, pageSize));
  //       // tourPackagesData = tourPackagesData.filter(
  //       //   (tp) => tp.price <= tourPackageBudget
  //       // );
  //       // Handle the predictions in your Node.js backend as needed
  //     } catch (error) {
  //       console.error("Error:", error.message);
  //     }
  //   };

  //   // Example usage
  //   const newTestData = {
  //     departureCity: 2,
  //     province: 2,
  //     city: 6,
  //     hotelRoomExpensePerPerson: 177.0,
  //     departureDate: 3,
  //     dinner: 43,
  //     transportType: 5,
  //   };
  //   selectedDepartureCity !== "Select City..." &&
  //     sendDataToPythonBackend(newTestData);
  // }, [selectedDepartureCity]);

  // //for accommodations
  // useEffect(() => {
  //   const sendDataToPythonBackend = async (newData) => {
  //     try {
  //       const response = await fetch("http://localhost:5003/predict", {
  //         // Use the Flask port
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           city: selectedDepartureCity.toLowerCase(),
  //           price: accommodationBudget,
  //         }),
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to send data to the Python backend");
  //       }

  //       const result = await response.json();
  //       console.log("Accommodations from the Python backend:", result);
  //       setAData(result);
  //       setAccommodations(paginate(result, accommodationPage, pageSize));
  //       // tourPackagesData = tourPackagesData.filter(
  //       //   (tp) => tp.price <= tourPackageBudget
  //       // );
  //       // Handle the predictions in your Node.js backend as needed
  //     } catch (error) {
  //       console.error("Error:", error.message);
  //     }
  //   };

  //   // Example usage
  //   const newTestData = {
  //     departureCity: 2,
  //     province: 2,
  //     city: 6,
  //     hotelRoomExpensePerPerson: 177.0,
  //     departureDate: 3,
  //     dinner: 43,
  //     transportType: 5,
  //   };
  //   selectedDepartureCity !== "Select City..." &&
  //     sendDataToPythonBackend(newTestData);
  // }, [selectedDepartureCity]);

  // useEffect(() => {
  //   const sendDataToPythonBackend = async (newData) => {
  //     try {
  //       const response = await fetch("http://localhost:5003/predict", {
  //         // Use the Flask port
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           city: selectedDestinationCity.toLowerCase(),
  //           price: accommodationBudget,
  //         }),
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to send data to the Python backend");
  //       }

  //       const result = await response.json();
  //       console.log("Accommodations from the Python backend:", result);
  //       setAData(result);
  //       setAccommodations(paginate(result, accommodationPage, pageSize));
  //       // tourPackagesData = tourPackagesData.filter(
  //       //   (tp) => tp.price <= tourPackageBudget
  //       // );
  //       // Handle the predictions in your Node.js backend as needed
  //     } catch (error) {
  //       console.error("Error:", error.message);
  //     }
  //   };

  //   // Example usage
  //   const newTestData = {
  //     departureCity: 2,
  //     province: 2,
  //     city: 6,
  //     hotelRoomExpensePerPerson: 177.0,
  //     departureDate: 3,
  //     dinner: 43,
  //     transportType: 5,
  //   };
  //   selectedDestinationCity !== "Select City..." &&
  //     sendDataToPythonBackend(newTestData);
  // }, [selectedDestinationCity]);

  // //for tour packages
  // useEffect(() => {
  //   const sendDataToPythonBackend = async (newData) => {
  //     try {
  //       const response = await fetch("http://localhost:5002/predict", {
  //         // Use the Flask port
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           transportType: selectedTransportType,
  //           price: tourPackageBudget,
  //         }),
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to send data to the Python backend");
  //       }

  //       const result = await response.json();
  //       console.log("Tour Packages from the Python backend:", result);
  //       setTpData(result);
  //       setTourPackages(paginate(result, tourPackagePage, pageSize));
  //       // tourPackagesData = tourPackagesData.filter(
  //       //   (tp) => tp.price <= tourPackageBudget
  //       // );
  //       // Handle the predictions in your Node.js backend as needed
  //     } catch (error) {
  //       console.error("Error:", error.message);
  //     }
  //   };

  //   // Example usage
  //   const newTestData = {
  //     departureCity: 2,
  //     province: 2,
  //     city: 6,
  //     hotelRoomExpensePerPerson: 177.0,
  //     departureDate: 3,
  //     dinner: 43,
  //     transportType: 5,
  //   };
  //   selectedTransportType !== "Select Transport..." &&
  //     sendDataToPythonBackend(newTestData);
  // }, [selectedTransportType]);

  // useEffect(() => {
  //   const sendDataToPythonBackend = async (newData) => {
  //     try {
  //       const response = await fetch("http://localhost:5001/predict", {
  //         // Use the Flask port
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           departureCity: selectedDepartureCity.toLowerCase(),
  //           price: tourPackageBudget,
  //           tour_packages: tourPackagesData,
  //         }),
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to send data to the Python backend");
  //       }

  //       const result = await response.json();
  //       console.log("Tour Packages from the Python backend:", result);
  //       setTpData(result);
  //       setTourPackages(paginate(result, tourPackagePage, pageSize));
  //       // tourPackagesData = tourPackagesData.filter(
  //       //   (tp) => tp.price <= tourPackageBudget
  //       // );
  //       // Handle the predictions in your Node.js backend as needed
  //     } catch (error) {
  //       console.error("Error:", error.message);
  //     }
  //   };

  //   // Example usage
  //   const newTestData = {
  //     departureCity: 2,
  //     province: 2,
  //     city: 6,
  //     hotelRoomExpensePerPerson: 177.0,
  //     departureDate: 3,
  //     dinner: 43,
  //     transportType: 5,
  //   };

  //   selectedDepartureCity !== "Select City..." &&
  //     sendDataToPythonBackend(newTestData);
  // }, [selectedDepartureCity]);

  // useEffect(() => {
  //   const sendDataToPythonBackend = async (newData) => {
  //     try {
  //       const response = await fetch("http://localhost:5000/predict", {
  //         // Use the Flask port
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           city: selectedDestinationCity.toLowerCase(),
  //           price: tourPackageBudget,
  //           tour_packages: tourPackagesData,
  //           departureCity: selectedDepartureCity,
  //         }),
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to send data to the Python backend");
  //       }

  //       const result = await response.json();
  //       console.log("Tour Packages from the Python backend:", result);
  //       setTpData(result);
  //       setTourPackages(paginate(result, tourPackagePage, pageSize));
  //       // tourPackagesData = tourPackagesData.filter(
  //       //   (tp) => tp.price <= tourPackageBudget
  //       // );
  //       // Handle the predictions in your Node.js backend as needed
  //     } catch (error) {
  //       console.error("Error:", error.message);
  //     }
  //   };

  //   // Example usage
  //   const newTestData = {
  //     departureCity: 2,
  //     province: 2,
  //     city: 6,
  //     hotelRoomExpensePerPerson: 177.0,
  //     departureDate: 3,
  //     dinner: 43,
  //     transportType: 5,
  //   };

  //   selectedDestinationCity !== "Select City..." &&
  //     sendDataToPythonBackend(newTestData);
  // }, [selectedDestinationCity]);

  // //filtering according to budget
  // if (tourPackageBudget) {
  //   // tourPackagesData = tourPackagesData.filter(
  //   //   (tp) => tp.price <= tourPackageBudget
  //   // );
  //   useEffect(() => {
  //     const sendDataToPythonBackend = async (newData) => {
  //       try {
  //         const response = await fetch("http://localhost:5007/predict", {
  //           // Use the Flask port
  //           method: "POST",
  //           headers: {
  //             "Content-Type": "application/json",
  //           },
  //           body: JSON.stringify({
  //             price: tourPackageBudget,
  //           }),
  //         });

  //         if (!response.ok) {
  //           throw new Error("Failed to send data to the Python backend");
  //         }

  //         const result = await response.json();
  //         console.log("Tour Packages filtered by tourPackageBudget:", result);
  //         setTpData(result);
  //         setTourPackages(paginate(result, tourPackagePage, pageSize));
  //         // tourPackagesData = tourPackagesData.filter(
  //         //   (tp) => tp.price <= tourPackageBudget
  //         // );
  //         // Handle the predictions in your Node.js backend as needed
  //       } catch (error) {
  //         console.error("Error:", error.message);
  //       }
  //     };

  //     // Example usage
  //     const newTestData = {
  //       departureCity: 2,
  //       province: 2,
  //       city: 6,
  //       hotelRoomExpensePerPerson: 177.0,
  //       departureDate: 3,
  //       dinner: 43,
  //       transportType: 5,
  //     };

  //     sendDataToPythonBackend(newTestData);
  //   }, []);
  // }
  // if (accommodationBudget) {
  //   // accommodationsData = accommodationsData.filter(
  //   //   (a) => a.hotelRoomExpensePerPerson <= accommodationBudget
  //   // );
  //   useEffect(() => {
  //     const sendDataToPythonBackend = async (newData) => {
  //       try {
  //         const response = await fetch("http://localhost:5008/predict", {
  //           // Use the Flask port
  //           method: "POST",
  //           headers: {
  //             "Content-Type": "application/json",
  //           },
  //           body: JSON.stringify({
  //             price: accommodationBudget,
  //           }),
  //         });

  //         if (!response.ok) {
  //           throw new Error("Failed to send data to the Python backend");
  //         }

  //         const result = await response.json();
  //         console.log(
  //           "Accommodations filtered by accommodationBudget:",
  //           result
  //         );
  //         setAData(result);
  //         setAccommodations(paginate(result, accommodationPage, pageSize));
  //         // tourPackagesData = tourPackagesData.filter(
  //         //   (tp) => tp.price <= tourPackageBudget
  //         // );
  //         // Handle the predictions in your Node.js backend as needed
  //       } catch (error) {
  //         console.error("Error:", error.message);
  //       }
  //     };

  //     // Example usage
  //     const newTestData = {
  //       departureCity: 2,
  //       province: 2,
  //       city: 6,
  //       hotelRoomExpensePerPerson: 177.0,
  //       departureDate: 3,
  //       dinner: 43,
  //       transportType: 5,
  //     };

  //     sendDataToPythonBackend(newTestData);
  //   }, []);
  // }
  // if (restaurantBudget) {
  //   // restaurantsData = restaurantsData.filter(
  //   //   (r) => r.averageFoodRate <= restaurantBudget
  //   // );
  //   useEffect(() => {
  //     const sendDataToPythonBackend = async (newData) => {
  //       try {
  //         const response = await fetch("http://localhost:5010/predict", {
  //           // Use the Flask port
  //           method: "POST",
  //           headers: {
  //             "Content-Type": "application/json",
  //           },
  //           body: JSON.stringify({
  //             price: restaurantBudget,
  //           }),
  //         });

  //         if (!response.ok) {
  //           throw new Error("Failed to send data to the Python backend");
  //         }

  //         const result = await response.json();
  //         console.log("Restaurants filtered by restaurantBudget:", result);
  //         setRData(result);
  //         setRestaurants(paginate(result, restaurantPage, pageSize));
  //         // tourPackagesData = tourPackagesData.filter(
  //         //   (tp) => tp.price <= tourPackageBudget
  //         // );
  //         // Handle the predictions in your Node.js backend as needed
  //       } catch (error) {
  //         console.error("Error:", error.message);
  //       }
  //     };

  //     // Example usage
  //     const newTestData = {
  //       departureCity: 2,
  //       province: 2,
  //       city: 6,
  //       hotelRoomExpensePerPerson: 177.0,
  //       departureDate: 3,
  //       dinner: 43,
  //       transportType: 5,
  //     };

  //     sendDataToPythonBackend(newTestData);
  //   }, []);
  // }
  // if (transportBudget) {
  //   // transportsData = transportsData.filter(
  //   //   (t) => t.seatPricePerPerson <= transportBudget
  //   // );
  //   useEffect(() => {
  //     const sendDataToPythonBackend = async (newData) => {
  //       try {
  //         const response = await fetch("http://localhost:5009/predict", {
  //           // Use the Flask port
  //           method: "POST",
  //           headers: {
  //             "Content-Type": "application/json",
  //           },
  //           body: JSON.stringify({
  //             price: transportBudget,
  //           }),
  //         });

  //         if (!response.ok) {
  //           throw new Error("Failed to send data to the Python backend");
  //         }

  //         const result = await response.json();
  //         console.log("Transports filtered by transportBudget:", result);
  //         setTData(result);
  //         setTransports(paginate(result, transportPage, pageSize));
  //         // tourPackagesData = tourPackagesData.filter(
  //         //   (tp) => tp.price <= tourPackageBudget
  //         // );
  //         // Handle the predictions in your Node.js backend as needed
  //       } catch (error) {
  //         console.error("Error:", error.message);
  //       }
  //     };

  //     // Example usage
  //     const newTestData = {
  //       departureCity: 2,
  //       province: 2,
  //       city: 6,
  //       hotelRoomExpensePerPerson: 177.0,
  //       departureDate: 3,
  //       dinner: 43,
  //       transportType: 5,
  //     };

  //     sendDataToPythonBackend(newTestData);
  //   }, []);
  // }

  // useEffects which will trigger re-render when page number gets changed

  useEffect(() => {
    tpData && setTourPackages(paginate(tpData, tourPackagePage, pageSize));
  }, [tourPackagePage]);
  useEffect(() => {
    rData && setRestaurants(paginate(rData, restaurantPage, pageSize));
  }, [restaurantPage]);
  useEffect(() => {
    setAccommodations(
      !aData
        ? paginate(accommodationsData, accommodationPage, pageSize)
        : paginate(aData, accommodationPage, pageSize)
    );
  }, [accommodationPage]);
  useEffect(() => {
    !tData
      ? paginate(transportsData, transportPage, pageSize)
      : paginate(tData, transportPage, pageSize);
  }, [transportPage]);

  // when this page is accessed through home page
  useEffect(() => {
    if (name) {
      if (type === "city") {
        const filteredTourPackages = tourPackagesData.filter(
          (d) => d.city === name
        );
        setTpData(filteredTourPackages);
        setTourPackages(
          paginate(filteredTourPackages, tourPackagePage, pageSize)
        );
      } else if (type === "province") {
        const filteredTourPackages = tourPackagesData.filter(
          (d) => d.province === name
        );
        setTpData(filteredTourPackages);
        setTourPackages(
          paginate(filteredTourPackages, tourPackagePage, pageSize)
        );
      }
    } else if (service) {
      if (service === "restaurant") {
        setTabIndex(3);
      } else if (service === "transport") {
        setTabIndex(2);
      } else if (service === "accommodation") {
        setTabIndex(1);
      }
    }
  }, []);

  // clearing query parameter of search when refreshing the page
  useEffect(() => {
    // Clear query parameters on page refresh
    const clearQueryParams = () => {
      const { pathname, search } = window.location;
      if (search !== "") {
        window.history.replaceState({}, document.title, pathname);
      }
    };

    clearQueryParams();

    // Add event listener to clear query params on page navigation
    const handleRouteChange = () => {
      clearQueryParams();
    };

    router.events.on("routeChangeComplete", handleRouteChange);

    // Cleanup
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router]);

  // when this page is being redirected due to search box
  useEffect(() => {
    if (search !== "") {
      try {
        const filteredTourPackages = tourPackagesData.filter(
          (d) => d.name.toLowerCase().indexOf(search.toLowerCase()) !== -1
        );
        setTpData(filteredTourPackages);
        setTourPackages(
          paginate(filteredTourPackages, tourPackagePage, pageSize)
        );
        const filteredAccommodations = accommodationsData.filter(
          (d) => d.name.toLowerCase().indexOf(search.toLowerCase()) !== -1
        );
        setAData(filteredAccommodations);
        setAccommodations(
          paginate(filteredAccommodations, accommodationPage, pageSize)
        );
        const filteredRestaurants = restaurantsData.filter(
          (d) => d.name.toLowerCase().indexOf(search.toLowerCase()) !== -1
        );
        setRData(filteredRestaurants);
        setRestaurants(paginate(filteredRestaurants, restaurantPage, pageSize));
        const filteredTransports = transportsData.filter(
          (d) => d.name.toLowerCase().indexOf(search.toLowerCase()) !== -1
        );
        setTData(filteredTransports);
        setTransports(paginate(filteredTransports, transportPage, pageSize));
      } catch (error) {
        console.log(error);
      }
    }
  }, [search]);

  // applying filters
  const handleApply = () => {
    // --------------------For Tour Packages filters--------------------
    // for single combo
    if (selectedDepartureCity !== "Select City...") {
      const filteredTourPackages = tourPackagesData.filter(
        (d) =>
          d.departureCity === selectedDepartureCity.toLowerCase() &&
          d.price <= tourPackagesPrice
      );
      setTpData(filteredTourPackages);
      setTourPackages(
        paginate(filteredTourPackages, tourPackagePage, pageSize)
      );
    } else if (selectedDestinationCity !== "Select City...") {
      const filteredTourPackages = tourPackagesData.filter(
        (d) =>
          d.city === selectedDestinationCity.toLowerCase() &&
          d.price <= tourPackagesPrice
      );
      setTpData(filteredTourPackages);
      setTourPackages(
        paginate(filteredTourPackages, tourPackagePage, pageSize)
      );
    } else if (selectedTransportType !== "Select Transport...") {
      const filteredTourPackages = tourPackagesData.filter(
        (d) =>
          d.transportType === selectedTransportType &&
          d.price <= tourPackagesPrice
      );
      setTpData(filteredTourPackages);
      setTourPackages(
        paginate(filteredTourPackages, tourPackagePage, pageSize)
      );
    }
    // for double combo
    if (
      selectedDepartureCity !== "Select City..." &&
      selectedDestinationCity !== "Select City..."
    ) {
      const filteredTourPackages = tourPackagesData.filter(
        (d) =>
          d.departureCity === selectedDepartureCity.toLowerCase() &&
          d.city === selectedDestinationCity.toLowerCase() &&
          d.price <= tourPackagesPrice
      );
      setTpData(filteredTourPackages);
      setTourPackages(
        paginate(filteredTourPackages, tourPackagePage, pageSize)
      );
    } else if (
      selectedDepartureCity !== "Select City..." &&
      selectedTransportType !== "Select Transport..."
    ) {
      const filteredTourPackages = tourPackagesData.filter(
        (d) =>
          d.departureCity === selectedDepartureCity.toLowerCase() &&
          d.transportType === selectedTransportType &&
          d.price <= tourPackagesPrice
      );
      setTpData(filteredTourPackages);
      setTourPackages(
        paginate(filteredTourPackages, tourPackagePage, pageSize)
      );
    } else if (
      selectedDestinationCity !== "Select City..." &&
      selectedTransportType !== "Select Transport..."
    ) {
      const filteredTourPackages = tourPackagesData.filter(
        (d) =>
          d.city === selectedDestinationCity.toLowerCase() &&
          d.transportType === selectedTransportType &&
          d.price <= tourPackagesPrice
      );
      setTpData(filteredTourPackages);
      setTourPackages(
        paginate(filteredTourPackages, tourPackagePage, pageSize)
      );
    }
    // for triple combo
    if (
      selectedDepartureCity !== "Select City..." &&
      selectedDestinationCity !== "Select City..." &&
      selectedTransportType !== "Select Transport..."
    ) {
      const filteredTourPackages = tourPackagesData.filter(
        (d) =>
          d.departureCity === selectedDepartureCity.toLowerCase() &&
          d.city === selectedDestinationCity.toLowerCase() &&
          d.transportType === selectedTransportType &&
          d.price <= tourPackagesPrice
      );
      console.log(filteredTourPackages);
      setTpData(filteredTourPackages);
      setTourPackages(
        paginate(filteredTourPackages, tourPackagePage, pageSize)
      );
    }
    // ---------------------- For Other's filters ---------------
    if (location !== "Select City...") {
      const filteredAccommodations = accommodationsData.filter(
        (d) =>
          d.city === location.toLowerCase() &&
          d.hotelRoomExpensePerPerson <= accommodationsPrice
      );
      const filteredTransports = transportsData.filter(
        (d) => d.city === location && d.seatPricePerPerson <= transportsPrice
      );
      const filteredRestaurants = restaurantsData.filter(
        (d) => d.city === location && d.averageFoodRate <= restaurantsPrice
      );

      setRData(filteredRestaurants);
      setRestaurants(paginate(filteredRestaurants, restaurantPage, pageSize));
      setTData(filteredTransports);
      setTransports(paginate(filteredTransports, transportPage, pageSize));
      setAData(filteredAccommodations);
      setAccommodations(
        paginate(filteredAccommodations, accommodationPage, pageSize)
      );
    }
    // ---------------------- For Transports -------------------
    if (
      selectedTransportType !== "Select City..." &&
      location !== "Select Transport"
    ) {
      const filteredTransports = transportsData.filter(
        (d) =>
          d.city === location &&
          d.seatPricePerPerson <= transportsPrice &&
          d.transportType === selectedTransportType
      );
      setTData(filteredTransports);
      setTransports(paginate(filteredTransports, transportPage, pageSize));
    }
  };

  useEffect(() => {
    const fetchRatings = async () => {
      const newRatings = await Promise.all(
        tourPackagesData.map(async (d) => {
          const rating = await getRating(d._id);
          return rating;
        })
      );
      setRatings(newRatings);
    };

    fetchRatings();
  }, [tourPackagesData]);

  const getRating = async (id) => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/tourPackageRatings",
        { serviceId: id }
      );
      const ratings = response.data;
      const sum = ratings.reduce((acc, rating) => acc + rating, 0);
      const average = sum / ratings.length;
      return Math.floor(average);
    } catch (error) {
      console.error("Error fetching rating:", error);
      return 0; // Return a default value in case of an error
    }
  };

  // Helper function to capitalize the first character
  const capitalizeFirstChar = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <Layout>
      <div>
        <div style={{ display: "flex" }}>
          <div
            style={{
              backgroundColor: "#143E56",
              width: "20%",
              marginTop: 58,
              marginLeft: "1%",
              borderRadius: 10,
              paddingTop: 50,
              paddingBottom: 50,
              paddingLeft: 20,
              paddingRight: 20,
              height: "0%",
            }}
          >
            {/* Filters */}
            <p style={{ fontWeight: "500" }}>Filters</p>
            <Text mt="10px">For Tour Packages</Text>
            {/* <div style={{ display: "flex" }}>
              <input
                id="tour_packages"
                type="checkbox"
                checked={isTourPackageVisible}
                onChange={() => setIsTourPackageVisible(!isTourPackageVisible)}
              />
              <label
                for="tour_packages"
                style={{ paddingLeft: 10, fontWeight: "300" }}
              >
                Tour Packages
              </label>
            </div>
            <div style={{ display: "flex" }}>
              <input
                id="transports"
                type="checkbox"
                checked={isTransportVisible}
                onChange={() => setIsTransportVisible(!isTransportVisible)}
              />
              <label
                for="transports"
                style={{ paddingLeft: 10, fontWeight: "300" }}
              >
                Transports
              </label>
            </div>
            <div style={{ display: "flex" }}>
              <input
                id="accommodations"
                type="checkbox"
                checked={isAccommodationVisible}
                onChange={() =>
                  setIsAccommodationVisible(!isAccommodationVisible)
                }
              />
              <label
                for="accommodations"
                style={{ paddingLeft: 10, fontWeight: "300" }}
              >
                Accommodations
              </label>
            </div>
            <div style={{ display: "flex" }}>
              <input
                id="restaurants"
                type="checkbox"
                checked={isRestaurantVisible}
                onChange={() => setIsRestaurantVisible(!isRestaurantVisible)}
              />
              <label
                for="restaurants"
                style={{ paddingLeft: 10, fontWeight: "300" }}
              >
                Restaurants
              </label>
            </div> */}
            {/* <div style={{ paddingTop: 10 }}>
              <p style={{ fontWeight: "500" }}>Price Range</p>
              <Slider
                aria-label="slider-ex-1"
                colorScheme="blue"
                defaultValue={30}
              >
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <SliderThumb />
              </Slider>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 10,
                  fontWeight: "bold",
                }}
              >
                <p>$50</p>
                <p>$1000+</p>
              </div>
            </div> */}
            <div>
              <p style={{ fontWeight: "500" }}>Departure City</p>
              <select
                style={{
                  backgroundColor: "#2A656D",
                  outline: "none",
                  width: "100%",
                  borderRadius: 10,
                  fontSize: 12,
                  paddingTop: 5,
                  paddingBottom: 5,
                }}
                value={selectedDepartureCity}
                onChange={(e) => setSelectedDepartureCity(e.target.value)}
              >
                <option value="Select City...">Select City...</option>
                <option value="Islamabad">Islamabad</option>
                <option value="Lahore">Lahore</option>
                <option value="Karachi">Karachi</option>
                <option value="Peshawar">Peshawar</option>
              </select>
            </div>
            <div style={{ paddingTop: 10 }}>
              <p style={{ fontWeight: "500" }}>Destination City</p>
              <select
                style={{
                  backgroundColor: "#2A656D",
                  outline: "none",
                  width: "100%",
                  borderRadius: 10,
                  fontSize: 12,
                  paddingTop: 5,
                  paddingBottom: 5,
                }}
                value={selectedDestinationCity}
                onChange={(e) => setSelectedDestinationCity(e.target.value)}
              >
                <option value="Select City...">Select City...</option>
                <option value="Lahore">Lahore</option>
                <option value="Karachi">Karachi</option>
                <option value="Peshawar">Peshawar</option>
                <option value="Quetta">Quetta</option>
              </select>
            </div>
            <div style={{ paddingTop: 10 }}>
              <p style={{ fontWeight: "500" }}>Transport Type</p>
              <select
                style={{
                  backgroundColor: "#2A656D",
                  outline: "none",
                  width: "100%",
                  borderRadius: 10,
                  fontSize: 12,
                  paddingTop: 5,
                  paddingBottom: 5,
                }}
                value={selectedTransportType}
                onChange={(e) => setSelectedTransportType(e.target.value)}
              >
                <option value="Select Transport...">Select Transport...</option>
                <option value="Coach">Coach</option>
                <option value="Cruise">Cruise</option>
                <option value="Airline">Airline</option>
                <option value="Jeep">Jeep</option>
                <option value="SUV">SUV</option>
                <option value="Minivan">Minivan</option>
              </select>
              <Text fontSize="xs">* Will also work on Transports</Text>
            </div>
            <Text mt="10px">For others</Text>
            <div>
              <p style={{ fontWeight: "500" }}>Location</p>
              <select
                style={{
                  backgroundColor: "#2A656D",
                  outline: "none",
                  width: "100%",
                  borderRadius: 10,
                  fontSize: 12,
                  paddingTop: 5,
                  paddingBottom: 5,
                }}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option value="Select City...">Select City...</option>
                <option value="Lahore">Lahore</option>
                <option value="Karachi">Karachi</option>
                <option value="Peshawar">Peshawar</option>
                <option value="Quetta">Quetta</option>
              </select>
            </div>
            <VStack mt="10px" gap="0px" alignItems="flex-start">
              <Text fontWeight="500">Tour Packages Price</Text>
              <Slider
                id="slider"
                defaultValue={400}
                min={200} // Set the minimum value to 100
                max={1500} // Set the maximum value to 10000
                colorScheme="teal"
                onChange={(v) => setTourPackagesPrice(v)}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                <SliderMark value={200} mt="1" fontSize="xs">
                  $200
                </SliderMark>
                <SliderMark value={1500} mt="1" ml="-8" fontSize="xs">
                  $1500
                </SliderMark>
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <Tooltip
                  hasArrow
                  bg="#2A656D"
                  color="white"
                  placement="top"
                  borderRadius="20px"
                  isOpen={showTooltip}
                  label={`$${tourPackagesPrice}`}
                >
                  <SliderThumb />
                </Tooltip>
              </Slider>
            </VStack>
            <VStack mt="20px" gap="0px" alignItems="flex-start">
              <Text fontWeight="500">Accommodations Price</Text>
              <Slider
                id="slider"
                defaultValue={400}
                min={100} // Set the minimum value to 100
                max={1000} // Set the maximum value to 10000
                colorScheme="teal"
                onChange={(v) => setAccommodationsPrice(v)}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                <SliderMark value={100} mt="1" fontSize="xs">
                  $100
                </SliderMark>

                <SliderMark value={1000} mt="1" ml="-8" fontSize="xs">
                  $1000
                </SliderMark>
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <Tooltip
                  hasArrow
                  bg="#2A656D"
                  color="white"
                  placement="top"
                  borderRadius="20px"
                  isOpen={showTooltip}
                  label={`$${accommodationsPrice}`}
                >
                  <SliderThumb />
                </Tooltip>
              </Slider>
            </VStack>
            <VStack mt="20px" gap="0px" alignItems="flex-start">
              <Text fontWeight="500">Transports Price</Text>
              <Slider
                id="slider"
                defaultValue={100}
                min={10} // Set the minimum value to 100
                max={500} // Set the maximum value to 10000
                colorScheme="teal"
                onChange={(v) => setTransportsPrice(v)}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                <SliderMark value={10} mt="1" fontSize="xs">
                  $10
                </SliderMark>

                <SliderMark value={500} mt="1" ml="-8" fontSize="xs">
                  $500
                </SliderMark>
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <Tooltip
                  hasArrow
                  bg="#2A656D"
                  color="white"
                  placement="top"
                  borderRadius="20px"
                  isOpen={showTooltip}
                  label={`$${transportsPrice}`}
                >
                  <SliderThumb />
                </Tooltip>
              </Slider>
            </VStack>
            <VStack mt="20px" gap="0px" alignItems="flex-start">
              <Text fontWeight="500">Restaurants Price</Text>
              <Slider
                id="slider"
                defaultValue={50}
                min={10} // Set the minimum value to 100
                max={100} // Set the maximum value to 10000
                colorScheme="teal"
                onChange={(v) => setRestaurantsPrice(v)}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                <SliderMark value={10} mt="1" fontSize="xs">
                  $10
                </SliderMark>
                <SliderMark value={100} mt="1" ml="-8" fontSize="xs">
                  $100
                </SliderMark>
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <Tooltip
                  hasArrow
                  bg="#2A656D"
                  color="white"
                  placement="top"
                  borderRadius="20px"
                  isOpen={showTooltip}
                  label={`$${restaurantsPrice}`}
                >
                  <SliderThumb />
                </Tooltip>
              </Slider>
            </VStack>
            <Button
              mt="20px"
              bg="#2A656D"
              _hover={{ opacity: 0.5 }}
              color="white"
              size="sm"
              onClick={handleApply}
            >
              Apply
            </Button>
          </div>
          <div
            style={{
              width: "61%",
              paddingTop: 50,
              paddingBottom: 50,
              paddingLeft: 30,
              paddingRight: 30,
              backgroundColor: "#143E56",
              marginTop: 58,
              borderRadius: 10,
              marginLeft: "1%",
            }}
          >
            {search && <Text>Showing results for {search}</Text>}
            <Tabs
              key={tabIndex}
              defaultIndex={tabIndex}
              w="100%"
              isLazy
              variant="soft-rounded"
            >
              <TabList overflow="auto">
                <Tab
                  borderRadius="10px"
                  fontSize="sm"
                  _selected={{ bg: "#2A656D", color: "white" }}
                >
                  Tour Packages
                </Tab>
                <Tab
                  borderRadius="10px"
                  fontSize="sm"
                  _selected={{ bg: "#2A656D", color: "white" }}
                >
                  Accommodations
                </Tab>
                <Tab
                  borderRadius="10px"
                  fontSize="sm"
                  _selected={{ bg: "#2A656D", color: "white" }}
                >
                  Transports
                </Tab>
                <Tab
                  borderRadius="10px"
                  fontSize="sm"
                  _selected={{ bg: "#2A656D", color: "white" }}
                >
                  Restaurants
                </Tab>
              </TabList>
              <TabPanels>
                <TabPanel>
                  {/* Tour packages section */}
                  <p style={{ fontWeight: "500" }}>
                    {tourPackages.length === 0
                      ? "No Tour Packages"
                      : `Tour Packages ${
                          name ? "in " + capitalizeFirstChar(name) : ""
                        }`}
                  </p>
                  {isTourPackageVisible &&
                    tpData &&
                    tourPackages.map((tp, i) => (
                      <Box
                        key={tp._id + tp.name + tp.price}
                        style={{
                          paddingTop: 10,
                          paddingBottom: 10,
                          width: "100%",
                        }}
                        _hover={{ opacity: 0.8 }}
                        cursor="pointer"
                        onClick={() => {
                          localStorage.setItem(
                            "currentService",
                            JSON.stringify({
                              serviceId: tp._id,
                              serviceType: "Tour Package",
                              serviceName: tp.name,
                              service: tp,
                            })
                          );
                          router.push("../tourPackage");
                        }}
                      >
                        <div
                          style={{
                            backgroundColor: "#2A656D",
                            borderRadius: 10,
                            display: "flex",
                            // alignItems: "center",
                          }}
                        >
                          <div>
                            <img
                              // src="/images/Murree.jpg"
                              style={{
                                height: "100%",
                                width: 210,
                                borderRadius: 10,
                              }}
                            />
                          </div>
                          <div>
                            <div style={{ padding: 10, fontSize: 12 }}>
                              <p>
                                <b>Company: </b>
                                {tp.businessName}
                              </p>
                              <p>
                                <b>Name: </b>
                                {tp.name}
                              </p>
                              <p>
                                <b>Destination: </b>
                                {capitalizeFirstChar(tp.destination) +
                                  ", " +
                                  capitalizeFirstChar(tp.city) +
                                  ", " +
                                  capitalizeFirstChar(tp.province)}
                              </p>
                              <p>
                                <b>Departure: </b>
                                {capitalizeFirstChar(tp.departureCity)}
                              </p>
                              <p>
                                <b>Price: </b>${tp.price}
                              </p>
                              <p>
                                <b>Transport Type: {tp.transportType}</b>
                              </p>
                              <p>
                                <b>Tour Duration</b> {tp.tourDuration}
                              </p>
                            </div>
                            <div style={{ flexDirection: "column" }}>
                              <div
                                style={{
                                  display: "flex",
                                  paddingLeft: 10,
                                  paddingBottom: 10,
                                }}
                              >
                                {[...Array(5)].map((_, index) => (
                                  <span
                                    key={index}
                                    className={
                                      index < 5
                                        ? "fa fa-star rated gold"
                                        : "fa fa-star not-rated"
                                    }
                                  ></span>
                                ))}
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  paddingLeft: 10,
                                  paddingBottom: 10,
                                }}
                              >
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/heart.png"
                                    style={{ height: 20, widht: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/shopping-cart.png"
                                    style={{ height: 20, widht: 20 }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Box>
                    ))}
                  <div>
                    {isTourPackageVisible && tpData && (
                      <Pagination
                        items={tpData.length} // 100
                        currentPage={tourPackagePage} // 1
                        pageSize={pageSize} // 10
                        onPageChange={(page) => setTourPackagePage(page)}
                      />
                    )}
                  </div>
                </TabPanel>
                <TabPanel>
                  {/* Accommodations section */}
                  <p style={{ fontWeight: "500" }}>
                    {accommodations.length === 0
                      ? "No Accommodations"
                      : "Accommodations"}
                  </p>
                  {isAccommodationVisible &&
                    accommodations &&
                    accommodations.map((a) => (
                      <Box
                        key={a.name + a.hotelRoomExpensePerPerson + a.city}
                        style={{
                          paddingTop: 10,
                          paddingBottom: 10,
                          width: "100%",
                          fontSize: 12,
                        }}
                        _hover={{ opacity: 0.8 }}
                        cursor="pointer"
                        onClick={() => {
                          localStorage.setItem(
                            "currentService",
                            JSON.stringify({
                              serviceId: a._id,
                              serviceType: "Accommodation",
                              serviceName: a.name,
                              service: a,
                            })
                          );
                          router.push("../accommodation");
                        }}
                      >
                        <div
                          style={{
                            backgroundColor: "#2A656D",
                            borderRadius: 10,
                            display: "flex",
                            // alignItems: "center",
                          }}
                        >
                          <div>
                            <img
                              // src="/images/Murree.jpg"
                              style={{
                                height: "100%",
                                width: 210,
                                borderRadius: 10,
                              }}
                            />
                          </div>
                          <div>
                            <div style={{ padding: 10 }}>
                              <p style={{ fontWeight: "500" }}>{a.name}</p>
                              <p style={{ fontWeight: "500" }}>
                                Location:{" "}
                                {capitalizeFirstChar(a.city) +
                                  ", " +
                                  capitalizeFirstChar(a.province)}
                              </p>
                              <p style={{ fontWeight: "500" }}>
                                Room price per person: $
                                {a.hotelRoomExpensePerPerson}
                              </p>
                            </div>
                            <div style={{ flexDirection: "column" }}>
                              <div
                                style={{
                                  display: "flex",
                                  paddingLeft: 10,
                                  paddingBottom: 10,
                                }}
                              >
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  paddingLeft: 10,
                                  paddingBottom: 10,
                                }}
                              >
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/heart.png"
                                    style={{ height: 20, widht: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/shopping-cart.png"
                                    style={{ height: 20, widht: 20 }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Box>
                    ))}
                  <div>
                    {isAccommodationVisible && (
                      <Pagination
                        items={
                          !aData ? accommodationsData.length : aData.length
                        } // 100
                        currentPage={accommodationPage} // 1
                        pageSize={pageSize} // 10
                        onPageChange={(page) => setAccommodationPage(page)}
                      />
                    )}
                  </div>
                </TabPanel>
                <TabPanel>
                  {/* Transports section */}
                  <p style={{ fontWeight: "500" }}>
                    {transports.length == 0 ? "No Transports" : "Transports"}
                  </p>
                  {isTransportVisible &&
                    transports &&
                    transports.map((t) => (
                      <Box
                        key={t.name + t.seatPricePerPerson + t.city}
                        style={{
                          paddingTop: 10,
                          paddingBottom: 10,
                          width: "100%",
                          fontSize: 12,
                        }}
                        _hover={{ opacity: 0.8 }}
                        cursor="pointer"
                        onClick={() => {
                          localStorage.setItem(
                            "currentService",
                            JSON.stringify({
                              serviceId: t._id,
                              serviceType: "Transport",
                              serviceName: t.name,
                              service: t,
                            })
                          );
                          router.push("../transport");
                        }}
                      >
                        <div
                          style={{
                            backgroundColor: "#2A656D",
                            borderRadius: 10,
                            display: "flex",
                            // alignItems: "center",
                          }}
                        >
                          <div>
                            <img
                              // src="/images/Murree.jpg"
                              style={{
                                height: "100%",
                                width: 210,
                                borderRadius: 10,
                              }}
                            />
                          </div>
                          <div>
                            <div style={{ padding: 10 }}>
                              <p style={{ fontWeight: "500" }}>{t.name}</p>
                              <p style={{ fontWeight: "500" }}>
                                Location: {t.city + ", " + t.province}
                              </p>
                              <p style={{ fontWeight: "500" }}>
                                Transport Type: {t.transportType}
                              </p>
                              <p style={{ fontWeight: "500" }}>
                                Seat price per person: ${t.seatPricePerPerson}
                              </p>
                            </div>
                            <div style={{ flexDirection: "column" }}>
                              <div
                                style={{
                                  display: "flex",
                                  paddingLeft: 10,
                                  paddingBottom: 10,
                                }}
                              >
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  paddingLeft: 10,
                                  paddingBottom: 10,
                                }}
                              >
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/heart.png"
                                    style={{ height: 20, widht: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/shopping-cart.png"
                                    style={{ height: 20, widht: 20 }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Box>
                    ))}
                  <div>
                    {isTransportVisible && (
                      <Pagination
                        items={!tData ? transportsData.length : tData.length} // 100
                        currentPage={transportPage} // 1
                        pageSize={pageSize} // 10
                        onPageChange={(page) => setTransportPage(page)}
                      />
                    )}
                  </div>
                </TabPanel>
                <TabPanel>
                  {/* Restaurants section */}
                  <p style={{ fontWeight: "500" }}>
                    {restaurants.length === 0
                      ? "No Restaurants"
                      : "Restaurants"}
                  </p>
                  {isRestaurantVisible &&
                    restaurants &&
                    restaurants.map((r) => (
                      <Box
                        key={r.name + r.averageFoodRate + r.city}
                        style={{
                          paddingTop: 10,
                          paddingBottom: 10,
                          width: "100%",
                          fontSize: 12,
                        }}
                        _hover={{ opacity: 0.8 }}
                        cursor="pointer"
                      >
                        <div
                          style={{
                            backgroundColor: "#2A656D",
                            borderRadius: 10,
                            display: "flex",
                            // alignItems: "center",
                          }}
                        >
                          <div>
                            <img
                              // src="/images/Murree.jpg"
                              style={{
                                height: "100%",
                                width: 210,
                                borderRadius: 10,
                              }}
                            />
                          </div>
                          <div>
                            <div style={{ padding: 10 }}>
                              <p style={{ fontWeight: "500" }}>{r.name}</p>
                              <p style={{ fontWeight: "500" }}>
                                Location: {r.city + ", " + r.province}
                              </p>
                              <p style={{ fontWeight: "500" }}>
                                Average Food Rate: ${r.averageFoodRate}
                              </p>
                            </div>
                            <div style={{ flexDirection: "column" }}>
                              <div
                                style={{
                                  display: "flex",
                                  paddingLeft: 10,
                                  paddingBottom: 10,
                                }}
                              >
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/star.png"
                                    style={{ height: 20, width: 20 }}
                                  />
                                </div>
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  paddingLeft: 10,
                                  paddingBottom: 10,
                                }}
                              >
                                <div style={{ paddingRight: 10 }}>
                                  <img
                                    src="/images/heart.png"
                                    style={{ height: 20, widht: 20 }}
                                  />
                                </div>
                                {/* <div style={{ paddingRight: 10 }}>
                            <img
                              src="/images/shopping-cart.png"
                              style={{ height: 20, widht: 20 }}
                            />
                          </div> */}
                              </div>
                            </div>
                          </div>
                        </div>
                      </Box>
                    ))}
                  <div>
                    {isRestaurantVisible && (
                      <Pagination
                        items={!rData ? restaurantsData.length : rData.length} // 100
                        currentPage={restaurantPage} // 1
                        pageSize={pageSize} // 10
                        onPageChange={(page) => setRestaurantPage(page)}
                      />
                    )}
                  </div>
                </TabPanel>
              </TabPanels>
            </Tabs>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const tpResponse = await axios.get("http://127.0.0.1:8000/tourpackages");
  const restaurantResponse = await axios.get(
    "http://127.0.0.1:8000/restaurants"
  );
  const transportResponse = await axios.get("http://127.0.0.1:8000/transports");
  const accommodationResponse = await axios.get(
    "http://127.0.0.1:8000/accommodations"
  );

  const restaurantsData = restaurantResponse.data;
  const transportsData = transportResponse.data;
  const accommodationsData = accommodationResponse.data;
  const tourPackagesData = tpResponse.data.filter(
    (d) => d.status === "approved"
  );

  return {
    props: {
      tourPackagesData,
      transportsData,
      accommodationsData,
      restaurantsData,
    },
  };
};
