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

export default function RegisterTourPackage({ tourPackage }) {
  const [packageName, setPackageName] = useState(tourPackage.packageName);
  const [departureCity, setDepartureCity] = useState(tourPackage.departureCity);
  const [destinations, setDestinations] = useState(tourPackage.destinations);
  const [breakfast, setBreakfast] = useState(tourPackage.breakfast);
  const [lunch, setLunch] = useState(tourPackage.lunch);
  const [dinner, setDinner] = useState(tourPackage.dinner);
  const [transportations, setTransportations] = useState(
    tourPackage.transportations || []
  );
  const [transportDetails, setTransportDetails] = useState(
    tourPackage.transportDetails
  );
  const [accommodations, setAccommodations] = useState(
    tourPackage.accommodations
  );
  const [accommodationDetails, setAccommodaitonDetails] = useState(
    tourPackage.accommodationDetails
  );
  const [inclusions, setInclusions] = useState(tourPackage.inclusions || []);
  const [exclusions, setExclusions] = useState(tourPackage.exclusions || []);
  const [tourDuration, setTourDuration] = useState(tourPackage.tourDuration);
  const [mealsCost, setMealsCost] = useState(tourPackage.mealsCost);
  const [accommodationsCost, setAccommodationsCost] = useState(
    tourPackage.accommodationsCost
  );
  const [transportationCost, setTransportationCost] = useState(
    tourPackage.transportationCost
  );
  const [images, setImages] = useState([]);
  const [imageUrls, setImageUrls] = useState(tourPackage.imageUrls || []);
  const fileInputRef = useRef();
  const toast = useToast();
  const router = useRouter();
  const loadingRef = useRef();
  const buttonRef = useRef();

  console.log(tourPackage);

  useEffect(() => {
    loadingRef.current.style.display = "none";
  }, []);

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

  const handleInclusions = (event) => {
    const { value, checked } = event.target;
    if (checked) {
      setInclusions((s) => [...s, value]);
    } else {
      setInclusions((s) => s.filter((d) => d !== value));
    }
  };

  const handleExclusions = (event) => {
    const { value, checked } = event.target;
    if (checked) {
      setExclusions((s) => [...s, value]);
    } else {
      setExclusions((s) => s.filter((d) => d !== value));
    }
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const storageRef = sRef(storage, `tourPackageImages/${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);
      console.log(file);
      loadingRef.current.style.display = "block";
      buttonRef.current.disabled = true;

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
            buttonRef.current.disabled = false;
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
    const userId = userResponse.data._id;
    const _id = tourPackage._id;
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/editBusinessTourPackage",
        {
          _id,
          userId,
          packageName,
          departureCity,
          destinations,
          breakfast,
          lunch,
          dinner,
          transportations,
          transportDetails,
          accommodations,
          accommodationDetails,
          inclusions,
          exclusions,
          tourDuration,
          mealsCost,
          accommodationsCost,
          transportationCost,
          imageUrls,
        }
      );
      toast({
        title: "Details updated successfully!",
        duration: 2000,
        isClosable: true,
        status: "success",
      });
      console.log("Tour package updated successfully:", response.data);
      router.push("../business/tourPackage");
    } catch (error) {
      console.error("Failed to update details:", error);
      toast({
        title: "Update failed!",
        duration: 2000,
        isClosable: true,
        status: "error",
      });
    }
  };

  const validateForm = () => {
    if (!packageName) {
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
    } else if (!transportDetails) {
      toast({
        description: "Transportation Details cannot be empty!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    } else if (!accommodations) {
      toast({
        description: "Accommodation(s) cannot be empty!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    } else if (!accommodationDetails) {
      toast({
        description: "Accommodation Details cannot be empty!",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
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
                value={packageName}
                onChange={(e) => setPackageName(e.target.value)}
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
              <FormLabel>Destination(s)</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="Murree, Nathiagali, Naran"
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
            <Box mt="1%" w="100%">
              <Text fontWeight="bold">Transportation(s)</Text>
              <Stack
                flexWrap="wrap"
                mt="10px"
                spacing={[1, 5]}
                direction={["column", "row"]}
              >
                {transportationsList.map((t) => (
                  <Checkbox
                    key={t}
                    size="sm"
                    colorScheme="white"
                    value={t}
                    onChange={handleTransportations}
                    isChecked={transportations.includes(t)}
                  >
                    {t}
                  </Checkbox>
                ))}
              </Stack>
            </Box>
            <FormControl mt="1%" isRequired>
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
            </FormControl>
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
            <FormControl mt="1%" isRequired>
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
            </FormControl>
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
                  ref={buttonRef}
                  bg="#2A656D"
                  color="white"
                  _hover={{ opacity: 0.5 }}
                >
                  Upload Image
                </Button>
              </label>
            </VStack>
            <Box mt="1%" w="100%">
              <Text fontWeight="bold">Inclusions</Text>
              <Stack
                flexWrap="wrap"
                mt="10px"
                spacing={[1, 5]}
                direction={["column", "row"]}
              >
                {inclusionsList.map((t) => (
                  <Checkbox
                    key={t}
                    size="sm"
                    colorScheme="white"
                    value={t}
                    onChange={handleInclusions}
                    isChecked={inclusions.includes(t)}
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
                    key={t}
                    size="sm"
                    colorScheme="white"
                    value={t}
                    onChange={handleExclusions}
                    isChecked={exclusions.includes(t)}
                  >
                    {t}
                  </Checkbox>
                ))}
              </Stack>
            </Box>
            <FormControl mt="1%" isRequired>
              <FormLabel>Tour Duration (Days)</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="Enter duration in days"
                size="md"
                type="number"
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
              <FormLabel>Accommodation Cost ($)</FormLabel>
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
              <FormLabel>Transportation Cost ($)</FormLabel>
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
              Save
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Layout>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.query;
  const response = await axios.get(
    `http://127.0.0.1:8000/getTourPackage/${id}`
  );
  const tourPackage = response.data;
  return {
    props: {
      tourPackage,
    },
  };
}
