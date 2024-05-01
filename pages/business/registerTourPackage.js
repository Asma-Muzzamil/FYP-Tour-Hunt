import {
  FormControl,
  FormLabel,
  Heading,
  Input,
  Select,
  VStack,
  Box,
  Stack,
  Checkbox,
  Text,
  HStack,
  Image,
  Button,
  useToast,
  Spinner,
} from "@chakra-ui/react";
import {
  ref as sRef,
  getDownloadURL,
  uploadBytesResumable,
  deleteObject,
} from "firebase/storage";
import { app, storage } from "../../components/firebase/firebase";
import Layout from "../../components/businessLayout";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

export default function RegisterTourPackage() {
  const [name, setName] = useState();
  const [departureCity, setDepartureCity] = useState("Islamabad");
  const [destinations, setDestinations] = useState();
  const [breakfast, setBreakfast] = useState();
  const [lunch, setLunch] = useState();
  const [dinner, setDinner] = useState();
  const [transportations, setTransportations] = useState([]);
  // const [transportDetails, setTransportDetails] = useState();
  const [accommodations, setAccommodations] = useState();
  // const [accommodationDetails, setAccommodaitonDetails] = useState();
  // const [inclusions, setInclusions] = useState([]);
  // const [exclusions, setExclusions] = useState([]);
  const [tourDuration, setTourDuration] = useState(0);
  const [mealsCost, setMealsCost] = useState();
  const [accommodationsCost, setAccommodationsCost] = useState();
  const [transportationCost, setTransportationCost] = useState();
  const [images, setImages] = useState([]);
  const [imageUrls, setImageUrls] = useState([]);
  const fileInputRef = useRef();
  const toast = useToast();
  const router = useRouter();
  const loadingRef = useRef();

  useEffect(() => {
    loadingRef.current.style.display = "none";
  }, []);

  // useEffect(() => {
  //   if (departureDate !== "" && arrivalDate !== "") {
  //     // Parse departureDate and arrivalDate strings to Date objects
  //     const parsedDepartureDate = new Date(departureDate);
  //     const parsedArrivalDate = new Date(arrivalDate);

  //     // Calculate the difference in milliseconds between the two dates
  //     const timeDifference =
  //       parsedArrivalDate.getTime() - parsedDepartureDate.getTime();

  //     // Convert the difference from milliseconds to days
  //     const days = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

  //     // Update state with the calculated number of days
  //     setTourDuration(days);
  //   }
  // }, [departureDate, arrivalDate]);

  const countries = ["Pakistan"];
  const provinces = [
    "Punjab",
    " Sindh",
    " Khyber Pakhtunkhwa",
    "Balochistan",
    "Gilgit-Baltistan",
    "Azad Kashmir",
  ];
  const cities = [
    "Abbottabad",
    "Ahmadpur East",
    "Ahmed Nager Chatha",
    "Akora Khattak",
    "Ali Khan Abad",
    "Alpuri",
    "Astore",
    "Attock",
    "Ayubia",
    "Badin",
    "Bagh",
    "Bahawalnagar",
    "Bahawalpur",
    "Banda Daud Shah",
    "Bannu",
    "Batkhela",
    "Battagram",
    "Bela",
    "Bhakkar",
    "Bhalwal",
    "Bhimber",
    "Bhirkan",
    "Burewala",
    "Chak",
    "Chakdara",
    "Chakwal",
    "Charsadda",
    "Chawinda",
    "Cherat",
    "Chichawatni",
    "Chilas",
    "Chiniot",
    "Chishtian",
    "Chitral",
    "Choa Saidan Shah",
    "Chohar Jamali",
    "Chunian",
    "Dadhar",
    "Dadu",
    "Daharki",
    "Dandot",
    "Dargai",
    "Darya Khan",
    "Daska",
    "Daud Khel",
    "Daulatpur",
    "Daur",
    "Dehri",
    "Dera Bugti",
    "Dera Ghazi Khan",
    "Dera Ismail Khan",
    "Dera Murad Jamali",
    "Dhadar",
    "Dhakla",
    "Dina",
    "Dinga",
    "Dipalpur",
    "Diplo",
    "Dokri",
    "Drosh",
    "Faisalabad",
    "Fateh Jang",
    "Gadani",
    "Gaggoo Mandi",
    "Gakuch",
    "Gandava",
    "Gandawah",
    "Garhi Khairo",
    "Ghari Dupatta",
    "Ghari Yasin",
    "Ghizer",
    "Ghotki",
    "Gilgit",
    "Gojra",
    "Gujar Khan",
    "Gujranwala",
    "Gujrat",
    "Gwadar",
    "Hadali",
    "Hafizabad",
    "Hala",
    "Hangu",
    "Haripur",
    "Harnai",
    "Hasilpur",
    "Haveli Lakha",
    "Havelian",
    "Hunza",
    "Hyderabad",
    "Islamabad",
    "Islamkot",
    "Jacobabad",
    "Jahanian Shah",
    "Jalalpur Jattan",
    "Jalalpur Pirwala",
    "Jampur",
    "Jamshoro",
    "Jand",
    "Jandola",
    "Jaranwala",
    "Jatoi Shimali",
    "Jauharabad",
    "Jhang",
    "Jhelum",
    "Jhudo",
    "Jiwani",
    "Jungshahi",
    "Kabirwala",
    "Kahror Pakka",
    "Kahuta",
    "Kakul",
    "Kalabagh",
    "Kalat",
    "Kaleke Mandi",
    "Kallar Kahar",
    "Kalur Kot",
    "Kamalia",
    "Kamoke",
    "Kamra",
    "Kandiaro",
    "Karachi",
    "Karak",
    "Karor Lal Esan",
    "Kashmor",
    "Kasur",
    "Katuri",
    "Keti Bandar",
    "Khairpur",
    "Khanewal",
    "Khanpur",
    "Kharian",
    "Khewra",
    "Khuzdar",
    "Khyber",
    "Kohat",
    "Kot Addu",
    "Kot Diji",
    "Kot Ghulam Muhammad",
    "Kot Mithan",
    "Kot Sultan",
    "Kotli",
    "Kotli Sattian",
    "Kotri",
    "Kulachi",
    "Kundian",
    "Kunjah",
    "Kunri",
    "Lahore",
    "Lakki Marwat",
    "Lala Musa",
    "Lalamusa",
    "Lalian",
    "Larkana",
    "Layyah",
    "Liaquat Pur",
    "Lodhran",
    "Loralai",
    "Lower Dir District",
    "Machi Goth",
    "Machulu",
    "Mailsi",
    "Makli",
    "Malakwal",
    "Mamoori",
    "Mandi Bahauddin",
    "Mandi Warburton",
    "Mangla",
    "Mankera",
    "Mardan",
    "Mastuj",
    "Matiari",
    "Matli",
    "Mehar",
    "Mehrabpur",
    "Mian Channu",
    "Mianwali",
    "Minchinabad",
    "Mingora",
    "Miram Shah",
    "Mirpur",
    "Mirpur Khas",
    "Mirpur Mathelo",
    "Mirpur Sakro",
    "Mithi",
    "Mitro",
    "Mohmand",
    "Morā",
    "Moro",
    "Multan",
    "Muridke",
    "Murree",
    "Mustafabad",
    "Muzaffarabad",
    "Nabisar",
    "Nagar Parkar",
    "Nankana Sahib",
    "Narang",
    "Narowal",
    "Naseerabad",
    "Naudero",
    "Naukot",
    "Naushahro Firoz",
    "Naushahra Virkan",
    "Nawabshah",
    "North Waziristan",
    "Noshero Feroz",
    "Nushki",
    "Nowshera",
    "Nowshera Cantonment",
    "Okara",
    "Ormara",
    "Paharpur",
    "Pakpattan",
    "Panjgur",
    "Pano Aqil",
    "Parachinar",
    "Pasni",
    "Pattoki",
    "Peshawar",
    "Pind Dadan Khan",
    "Pindi Bhattian",
    "Pindigheb",
    "Pir Jo Goth",
    "Pir Mahal",
    "Pishin",
    "Pithoro",
    "Pīr jo Goth",
    "Quetta",
    "Rabwah",
    "Rahim Yar Khan",
    "Raiwind",
    "Raja Jang",
    "Rajanpur",
    "Ranipur",
    "Rasulnagar",
    "Rawalakot",
    "Rawalpindi",
    "Renala Khurd",
    "Risalpur Cantonment",
    "Rohri",
    "Rojhan",
    "Rohri",
    "Sadiqabad",
    "Sahiwal",
    "Sahiwal",
    "Sakrand",
    "Samaro",
    "Sambrial",
    "Sanghar",
    "Sangla Hill",
    "Sarai Alamgir",
    "Sarai Naurang",
    "Sarai Sidhu",
    "Sargodha",
    "Sehwan",
    "Sehwan Sharif",
    "Shabqadar",
    "Shahdad Kot",
    "Shahdadpur",
    "Shahkot",
    "Shakargarr",
    "Shakargarh",
    "Shamkhor",
    "Shangla",
    "Sharaqpur Sharif",
    "Sheikhupura",
    "Shikarpur",
    "Shujaabad",
    "Sialkot",
    "Sibi",
    "Sillānwāli",
    "Sita Road",
    "Skardu",
    "Sobhodero",
    "Sodhra",
    "Sohawa",
    "Sohbatpur",
    "Sukheke",
    "Sukkur",
    "Swabi",
    "Swat",
    "Talagang",
    "Talhar",
    "Tando Adam",
    "Tando Allahyar",
    "Tando Bago",
    "Tando Jam",
    "Tando Muhammad Khan",
    "Tangi",
    "Tank",
    "Tarbela",
    "Tatlay Wali",
    "Taunsa",
    "Taxila",
    "Thal",
    "Thatta",
    "Thul",
    "Tobatek Singh",
    "Topi",
    "Turbat",
    "Ubauro",
    "Umarkot",
    "Umerkot",
    "Upper Dir",
    "Usta Muhammad",
    "Uthal",
    "Vehari",
    "Wadh",
    "Wah Cantonment",
    "Warah",
    "Wazirabad",
    "Yazman",
    "Zafarwal",
    "Zahir Pir",
    "Zaida",
    "Zhob",
  ];

  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [selectedProvince, setSelectedProvince] = useState(provinces[0]);
  const [selectedCity, setSelectedCity] = useState(cities[0]);

  const departureCities = [
    "Islamabad",
    "Karachi",
    "Lahore",
    "Rawalpindi",
    "Peshawar",
    "Quetta",
    "Multan",
    "Faisalabad",
    "Sialkot",
    "Gujranwala",
    "Hyderabad",
    "Bahawalpur",
    "Sargodha",
    "Sukkur",
    "Gujrat",
    "Jhelum",
    "Abbottabad",
    "Muzaffarabad",
    "Murree",
    "Swat",
  ];
  const [selectedValue, setSelectedValue] = useState(departureCities[0]);

  const transportationsList = ["Bus", "SUV", "Jeep", "Airline", "Cruise"];
  const [selectedTransport, setSelectedTransport] = useState(
    transportationsList[0]
  );

  const inclusionsList = [
    "Meals",
    "Transportation",
    "Accommodation",
    "Activities",
    "Equipment Rental",
    "Entrance Fees",
    "Taxes and Service Charges",
  ];
  const exclusionsList = [
    "Airfare",
    "Travel Insurances",
    "Personal Expenses",
    "Optional Activities",
    "Visa and Passport Fees",
    "Medical Expenses",
    "Tips and Gratuities",
    "Airport Transfers",
  ];

  const handleTransportations = (event) => {
    const { value, checked } = event.target;
    if (checked) {
      setTransportations((s) => [...s, value]);
    } else {
      setTransportations((s) => s.filter((d) => d !== value));
    }
  };

  // const handleInclusions = (event) => {
  //   const { value, checked } = event.target;
  //   if (checked) {
  //     setInclusions((s) => [...s, value]);
  //   } else {
  //     setInclusions((s) => s.filter((d) => d !== value));
  //   }
  // };

  // const hanldeExclusions = (event) => {
  //   const { value, checked } = event.target;
  //   if (checked) {
  //     setExclusions((s) => [...s, value]);
  //   } else {
  //     setExclusions((s) => s.filter((d) => d !== value));
  //   }
  // };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const storageRef = sRef(storage, `tourPackageImages/${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);
      console.log(file);
      loadingRef.current.style.display = "block";

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          console.log(snapshot);
        },
        (error) => {
          alert(error);
        },
        () => {
          getDownloadURL(uploadTask.snapshot.ref).then(async (downloadURL) => {
            console.log("File available at: " + downloadURL);
            setImages((prev) => [...prev, file]);
            setImageUrls((p) => [...p, downloadURL]);
            loadingRef.current.style.display = "none";
          });
        }
      );
    }
  };

  const handleRemoveImage = async (index) => {
    try {
      // Get the URL of the image to be deleted
      const imageUrl = imageUrls[index];
      loadingRef.current.style.display = "block";

      // Delete the image from Firebase Storage
      const storageRef = sRef(storage, imageUrl);
      await deleteObject(storageRef);
      loadingRef.current.style.display = "none";

      // Remove the image URL from state
      setImageUrls((prevUrls) => {
        const updatedUrls = [...prevUrls];
        updatedUrls.splice(index, 1);
        return updatedUrls;
      });

      // Remove the image from the state
      setImages((prevImages) => {
        const updatedImages = [...prevImages];
        updatedImages.splice(index, 1);
        return updatedImages;
      });
    } catch (error) {
      console.error("Error deleting image from Firebase Storage:", error);
    }
  };

  const handleSubmit = async () => {
    validateForm();
    const userResponse = await axios.post(
      "http://127.0.0.1:8000/findUserUsingEmail",
      { email: localStorage.getItem("currentUser") }
    );
    const userId = userResponse.data.userId;
    const businessResponse = await axios.post(
      "http://127.0.0.1:8000/getBusiness",
      { id: userResponse.data._id }
    );
    const businessName = businessResponse.data.businessName;
    const price =
      parseInt(mealsCost) +
      parseInt(transportationCost) +
      parseInt(accommodationsCost);
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/registerBusinessTourPackage",
        {
          userId,
          name,
          businessName,
          departureCity,
          city: selectedCity,
          breakfast,
          destination: destinations,
          lunch,
          province: selectedProvince,
          country: selectedCountry,
          dinner,
          transportType: selectedTransport,
          // transportDetails,
          hotelCompanyName: accommodations,
          // accommodationDetails,
          // inclusions,
          // exclusions,
          tourDuration,
          foodPrice: mealsCost,
          hotelRoomExpensePerPerson: accommodationsCost,
          transportExpensePerPerson: transportationCost,
          imageUrls,
          price,
          status: "pending",
        }
      );
      toast({
        title: "Registration successfull!",
        description: "Your registration will be verified and approved by admin",
        duration: 3000,
        isClosable: true,
        status: "success",
      });
      console.log("Tour package registered successfully:", response.data);
      router.push("../business/tourPackage");
    } catch (error) {
      console.error("Failed to register tour package:", error);
      toast({
        title: "Registration failed!",
        duration: 2000,
        isClosable: true,
        status: "error",
      });
    }
  };

  const validateForm = () => {
    if (!name) {
      toast({
        description: "Package Name cannot be empty!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    } else if (!destinations) {
      toast({
        description: "Destination(s) cannot be empty!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
      // } else if (!transportDetails) {
      //   toast({
      //     description: "Transportation Details cannot be empty!",
      //     status: "error",
      //     duration: 2000,
      //     isClosable: true,
      //   });
    } else if (!accommodations) {
      toast({
        description: "Accommodation(s) cannot be empty!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
      // } else if (!accommodationDetails) {
      //   toast({
      //     description: "Accommodation Details cannot be empty!",
      //     status: "error",
      //     duration: 2000,
      //     isClosable: true,
      //   });
    } else if (!tourDuration) {
      toast({
        description: "Tour Duration cannot be empty!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    } else if (
      isNaN(tourDuration) ||
      tourDuration <= 0 ||
      tourDuration >= 9999
    ) {
      toast({
        description: "Tour Duration must be a number between 1 and 9999!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    } else if (!mealsCost) {
      toast({
        description: "Meals Cost cannot be empty!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    } else if (isNaN(mealsCost) || mealsCost <= 0 || mealsCost >= 9999) {
      toast({
        description: "Meals Cost must be a number between 1 and 9999!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    } else if (!accommodationsCost) {
      toast({
        description: "Accommodation Cost cannot be empty!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    } else if (
      isNaN(accommodationsCost) ||
      accommodationsCost <= 0 ||
      accommodationsCost >= 9999
    ) {
      toast({
        description: "Accommodation Cost must be a number between 1 and 9999!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    } else if (!transportationCost) {
      toast({
        description: "Transportation Cost cannot be empty!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    } else if (
      isNaN(transportationCost) ||
      transportationCost <= 0 ||
      transportationCost >= 9999
    ) {
      toast({
        description: "Transportation Cost must be a number between 1 and 9999!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    }
  };

  return (
    <Layout>
      <VStack w="100%" p="2%" pt="40px">
        <Box w="100%" borderRadius="10px" p="20px" bg="#143E56">
          <Heading size="sm">Tour Package Registration</Heading>
          <VStack mt="2%">
            <FormControl isRequired>
              <FormLabel>Package Name</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="Murree Package"
                size="md"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </FormControl>
            <FormControl mt="1%" isRequired>
              <FormLabel>Departure City</FormLabel>
              <Select
                value={selectedValue}
                onChange={(e) => setSelectedValue(e.target.value)}
                border="none"
                borderBottom="1px"
              >
                {departureCities.map((dc) => (
                  <option style={{ backgroundColor: "#1F516D" }} value={dc}>
                    {dc}
                  </option>
                ))}
              </Select>
            </FormControl>
            <FormControl mt="1%" isRequired>
              <FormLabel>Destination City</FormLabel>
              <Select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                border="none"
                borderBottom="1px"
              >
                {cities.map((dc) => (
                  <option style={{ backgroundColor: "#1F516D" }} value={dc}>
                    {dc}
                  </option>
                ))}
              </Select>
            </FormControl>
            <FormControl mt="1%" isRequired>
              <FormLabel>Province</FormLabel>
              <Select
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                border="none"
                borderBottom="1px"
              >
                {provinces.map((dc) => (
                  <option style={{ backgroundColor: "#1F516D" }} value={dc}>
                    {dc}
                  </option>
                ))}
              </Select>
            </FormControl>
            <FormControl mt="1%" isRequired>
              <FormLabel>Country</FormLabel>
              <Select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                border="none"
                borderBottom="1px"
              >
                {countries.map((dc) => (
                  <option style={{ backgroundColor: "#1F516D" }} value={dc}>
                    {dc}
                  </option>
                ))}
              </Select>
            </FormControl>
            <FormControl mt="1%" isRequired>
              <FormLabel>Destination(s)</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="Watchtower, Shahi Garden, Badshahi Mosque"
                size="md"
                value={destinations}
                onChange={(e) => setDestinations(e.target.value)}
              />
            </FormControl>
            <FormControl>
              <FormLabel>Breakfast</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="Naan Chanay, Rotti"
                size="md"
                value={breakfast}
                onChange={(e) => setBreakfast(e.target.value)}
              />
            </FormControl>
            <FormControl>
              <FormLabel>Lunch</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="Biryani, Chicken Kebab"
                size="md"
                value={lunch}
                onChange={(e) => setLunch(e.target.value)}
              />
            </FormControl>
            <FormControl>
              <FormLabel>Dinner</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="Mutton, Beef, Rotti"
                size="md"
                value={dinner}
                onChange={(e) => setDinner(e.target.value)}
              />
            </FormControl>
            <FormControl mt="1%" isRequired>
              <FormLabel>Transport</FormLabel>
              <Select
                value={selectedTransport}
                onChange={(e) => setSelectedTransport(e.target.value)}
                border="none"
                borderBottom="1px"
              >
                {transportationsList.map((dc) => (
                  <option style={{ backgroundColor: "#1F516D" }} value={dc}>
                    {dc}
                  </option>
                ))}
              </Select>
            </FormControl>
            {/* <Box mt="1%" w="100%">
              <Text fontWeight="bold">Transportation(s)</Text>
              <Stack
                flexWrap="wrap"
                mt="10px"
                spacing={[1, 5]}
                direction={["column", "row"]}
              >
                {transportationsList.map((t) => (
                  <Checkbox
                    size="sm"
                    colorScheme="white"
                    value={t}
                    onChange={handleTransportations}
                  >
                    {t}
                  </Checkbox>
                ))}
              </Stack>
            </Box> */}
            {/* <FormControl mt="1%" isRequired>
              <FormLabel>Transportation Details</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="The bus is airconditioned. There are 7 jeeps."
                size="md"
                value={transportDetails}
                onChange={(e) => setTransportDetails(e.target.value)}
              />
            </FormControl> */}
            <FormControl mt="1%" isRequired>
              <FormLabel>Accommodation(s)</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="Riazi Hills, Murre Hotel"
                size="md"
                value={accommodations}
                onChange={(e) => setAccommodations(e.target.value)}
              />
            </FormControl>
            {/* <FormControl mt="1%" isRequired>
              <FormLabel>Accommodation Details</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="The hotel rooms are airconditioned. Rooms are neat and clean."
                size="md"
                value={accommodationDetails}
                onChange={(e) => setAccommodaitonDetails(e.target.value)}
              />
            </FormControl> */}
            <VStack w="100%" mt="1%" alignItems="flex-start">
              <Text fontWeight="bold">Upload Images</Text>
              {images.map((image, index) => (
                <HStack
                  key={index}
                  alignItems="center"
                  p="5px 10px"
                  borderRadius="10px"
                  bg="#2A656D"
                >
                  <Text>{image.name}</Text>
                  <Image
                    onClick={() => handleRemoveImage(index)}
                    _hover={{ opacity: 0.5 }}
                    cursor="pointer"
                    src="/images/close.png"
                    h="10px"
                  />
                </HStack>
              ))}
              <Spinner ref={loadingRef} />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                id="file-input"
                hidden
                onChange={handleImageUpload}
              />
              <label htmlFor="file-input">
                <Button
                  onClick={() => fileInputRef.current.click()}
                  bg="#2A656D"
                  color="white"
                  _hover={{ opacity: 0.5 }}
                >
                  Upload Image
                </Button>
              </label>
            </VStack>
            {/* <Box mt="1%" w="100%">
              <Text fontWeight="bold">Inclusions</Text>
              <Stack
                flexWrap="wrap"
                mt="10px"
                spacing={[1, 5]}
                direction={["column", "row"]}
              >
                {inclusionsList.map((t) => (
                  <Checkbox
                    size="sm"
                    colorScheme="white"
                    value={t}
                    onChange={handleInclusions}
                  >
                    {t}
                  </Checkbox>
                ))}
              </Stack>
            </Box>
            <Box mt="1%" w="100%">
              <Text fontWeight="bold">Exclusions</Text>
              <Stack
                flexWrap="wrap"
                mt="10px"
                spacing={[1, 5]}
                direction={["column", "row"]}
              >
                {exclusionsList.map((t) => (
                  <Checkbox
                    size="sm"
                    colorScheme="white"
                    value={t}
                    onChange={hanldeExclusions}
                  >
                    {t}
                  </Checkbox>
                ))}
              </Stack>
            </Box> */}
            <FormControl mt="1%" isRequired>
              <FormLabel>Tour Duration (Days)</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="Enter duration in days"
                size="md"
                value={tourDuration}
                onChange={(e) => setTourDuration(e.target.value)}
              />
            </FormControl>
            <FormControl mt="1%" isRequired>
              <FormLabel>Meals Cost ($)</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="Enter cost in $"
                size="md"
                value={mealsCost}
                onChange={(e) => setMealsCost(e.target.value)}
              />
            </FormControl>
            <FormControl mt="1%" isRequired>
              <FormLabel>Hotel Room Expense Per Person ($)</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="Enter cost in $"
                size="md"
                value={accommodationsCost}
                onChange={(e) => setAccommodationsCost(e.target.value)}
              />
            </FormControl>
            <FormControl mt="1%" isRequired>
              <FormLabel>Transport Expense Per Person ($)</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="Enter cost in $"
                size="md"
                value={transportationCost}
                onChange={(e) => setTransportationCost(e.target.value)}
              />
            </FormControl>
            <Box w="100%">
              <Text fontWeight="bold">
                Total Cost:{" $"}
                {(parseInt(mealsCost) || 0) +
                  (parseInt(transportationCost) || 0) +
                  (parseInt(accommodationsCost) || 0)}
              </Text>
            </Box>
            <Button
              onClick={handleSubmit}
              bg="#398D2C"
              color="white"
              _hover={{ opacity: 0.5 }}
            >
              Submit
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Layout>
  );
}
