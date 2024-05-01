import { useState, useEffect } from "react";
import Layout from "../../components/layout";
import { useRouter } from "next/router";
import {
  Text,
  Input,
  Heading,
  Stack,
  Checkbox,
  Button,
  FormControl,
  FormLabel,
  useToast,
  Select,
  Flex,
} from "@chakra-ui/react";
import axios from "axios";

export default function Signup() {
  const router = useRouter();
  const toast = useToast();
  const [businessName, setBusinessName] = useState("");
  const [country, setCountry] = useState("Pakistan");
  const [province, setProvince] = useState("Punjab");
  const [city, setCity] = useState("Lahore");
  const [contact, setContact] = useState("");
  const [services, setServices] = useState([]);
  const [cnic, setCnic] = useState();
  const countries = ["Pakistan"]; // Example options
  const provinces = [
    "Punjab",
    " Sindh",
    " Khyber Pakhtunkhwa",
    "Balochistan",
    "Gilgit-Baltistan",
    "Azad Kashmir",
  ]; // Example options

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

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("currentUser") || false;
    console.log(isLoggedIn);
    if (!isLoggedIn) {
      router.push("../login");
    }
  }, []);

  useEffect(() => {
    preventUnwantedBehavior();
  });

  const handleCheckboxChange = (event) => {
    const { value, checked } = event.target;
    if (checked) {
      setServices((prevServices) => [...prevServices, value]);
    } else {
      setServices((prevServices) =>
        prevServices.filter((service) => service !== value)
      );
    }
  };

  const preventUnwantedBehavior = async () => {
    const user = await axios.post("http://127.0.0.1:8000/findUserUsingEmail", {
      email: localStorage.getItem("currentUser"),
    });
    const userId = user.data.userId;
    try {
      const businessResponse = await axios.post(
        "http://127.0.0.1:8000/getBusiness",
        { id: userId }
      );
      router.push("../business/dashboard");
    } catch (error) {
      try {
        const biResponse = await axios.post(
          "http://127.0.0.1:8000/getBusinessInvite",
          { id: userId }
        );
        router.push("../business/dashboard");
      } catch (error) {}
    }
  };

  const checkInvite = async (userId) => {
    try {
      const biResponse = await axios.post(
        "http://127.0.0.1:8000/getBusinessInvite",
        {
          id: userId,
        }
      );
      console.log(biResponse.data);
      router.push("../business/dashboard");
    } catch (error) {
      submitForm();
    }
  };

  const submitForm = async () => {
    const user = await axios.post("http://127.0.0.1:8000/findUserUsingEmail", {
      email: localStorage.getItem("currentUser"),
    });

    const userId = user.data.userId;
    console.log(userId);
    const formData = {
      userId,
      businessName,
      country,
      province,
      city,
      contact,
      services,
      cnic,
      status: "Pending",
    };
    console.log(formData);
    localStorage.setItem("businessName", businessName);
    console.log("business name is ",localStorage.getItem("businessName"))
    const response = await axios.post(
      "http://127.0.0.1:8000/registerBusiness",
      formData
    );
    if (response.status === 200) {
      toast({
        title: "Request Submitted Successfully!",
        description:
          "Your request has been submitted successfully! You will be notified for the response.",
        duration: 3000,
        isClosable: true,
        status: "success",
      });
      router.push("../business/dashboard");
    } else {
      toast({
        title: "Request Failed!",
        description: "Oops! Something went wrong! Plz try again.",
        duration: 3000,
        isClosable: true,
        status: "error",
      });
    }
  };

  const handleSubmit = async () => {
    // Business Name validation
    if (
      !businessName ||
      typeof businessName !== "string" ||
      businessName.length > 100
    ) {
      toast({
        title: "Invalid Input",
        description:
          "Please provide a valid business name (maximum 100 characters).",
        duration: 3000,
        isClosable: true,
        status: "error",
      });
      return;
    }
    // Contact validation
    const contactRegex = /^\d{11}$/;
    if (!contactRegex.test(contact)) {
      toast({
        title: "Invalid Input",
        description: "Please provide a valid contact number (up to 11 digits).",
        duration: 3000,
        isClosable: true,
        status: "error",
      });
      return;
    }

    // CNIC validation
    const cnicPattern = /^\d{5}-\d{7}-\d{1}$/;
    if (!cnicPattern.test(cnic)) {
      toast({
        title: "Invalid Input",
        description:
          "Please provide a valid CNIC number (format: xxxxx-xxxxxxx-x).",
        duration: 3000,
        isClosable: true,
        status: "error",
      });
      return;
    }

    const user = await axios.post("http://127.0.0.1:8000/findUserUsingEmail", {
      email: localStorage.getItem("currentUser"),
    });
    const userId = user.data._id;
    console.log(checkInvite(userId));
  };

  return (
    <Layout>
      <div className="business-signup-container">
        <div className="business-signup-wrapper">
          <Heading mb="10px" size="md" mt="40px">
            Signup for Business Account
          </Heading>
          <div className="signup-container">
            <FormControl isRequired>
              <FormLabel fontWeight="bold">Business Name:</FormLabel>
              <Input
                borderRadius="10px"
                padding="10px"
                variant="flushed"
                placeholder="Ali Travels"
                size="md"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
              />
            </FormControl>
            <FormControl isRequired mt="20px">
              <FormLabel fontWeight="bold">Location:</FormLabel>
              <Flex>
                <Select
                  variant="flushed"
                  borderRadius="10px"
                  padding="10px"
                  size="md"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  width="38%" // Adjust width as needed
                  mr="10px" // Add margin-right to separate the Select components
                >
                  {countries.map((countryOption) => (
                    <option
                      key={countryOption}
                      value={countryOption}
                      style={{ backgroundColor: "#1F516D" }}
                    >
                      {countryOption}
                    </option>
                  ))}
                </Select>
                <Select
                  variant="flushed"
                  borderRadius="10px"
                  padding="10px"
                  size="md"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  width="38%" // Adjust width as needed
                  mr="10px" // Add margin-right to separate the Select components
                >
                  {provinces.map((provinceOption) => (
                    <option
                      key={provinceOption}
                      value={provinceOption}
                      style={{ backgroundColor: "#1F516D" }}
                    >
                      {provinceOption}
                    </option>
                  ))}
                </Select>
                <Select
                  variant="flushed"
                  borderRadius="10px"
                  padding="10px"
                  size="md"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  width="38%" // Adjust width as needed
                >
                  {cities.map((cityOption) => (
                    <option
                      key={cityOption}
                      value={cityOption}
                      style={{ backgroundColor: "#1F516D" }}
                    >
                      {cityOption}
                    </option>
                  ))}
                </Select>
              </Flex>
            </FormControl>
            <FormControl isRequired mt="20px">
              <FormLabel fontWeight="bold">Contact:</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="03135068731"
                size="md"
                value={contact}
                onChange={(e) => {
                  if (contact.length < 11) setContact(e.target.value);
                  if (e.nativeEvent.inputType === "deleteContentBackward") {
                    console.log("Backspace pressed");
                    setContact(e.target.value);
                  }
                }}
                type="number"
              />
            </FormControl>
            <FormControl isRequired mt="20px">
              <FormLabel fontWeight="bold">Cnic:</FormLabel>
              <Input
                variant="flushed"
                borderRadius="10px"
                padding="10px"
                placeholder="35032-9457683-1"
                size="md"
                value={cnic}
                onChange={(e) => setCnic(e.target.value)}
              />
            </FormControl>
            <Text mt="20px" fontWeight="bold">
              Services:
            </Text>
            <Text mt="5px" fontSize="sm" opacity="0.8">
              Select one or more services you are offering
            </Text>
            <Stack
              flexWrap="wrap"
              mt="10px"
              spacing={[1, 2]}
              direction={["column", "row"]}
            >
              <Checkbox
                size="sm"
                colorScheme="white"
                value="Tour Package"
                onChange={handleCheckboxChange}
              >
                Tour Package
              </Checkbox>
              <Checkbox
                size="sm"
                colorScheme="white"
                value="Restaurant"
                onChange={handleCheckboxChange}
              >
                Restaurant
              </Checkbox>
              <Checkbox
                size="sm"
                colorScheme="white"
                value="Transport"
                onChange={handleCheckboxChange}
              >
                Transport
              </Checkbox>
              <Checkbox
                size="sm"
                colorScheme="white"
                value="Guide"
                onChange={handleCheckboxChange}
              >
                Guide
              </Checkbox>
              <Checkbox
                size="sm"
                colorScheme="white"
                value="Accommodation"
                onChange={handleCheckboxChange}
              >
                Accommodation
              </Checkbox>
            </Stack>
            <Stack
              direction={["column", "row"]}
              mt="20px"
              justifyContent="space-evenly"
            >
              <Button
                _hover={{ opacity: 0.5 }}
                bg="#398D2C"
                size="sm"
                color="white"
                onClick={handleSubmit}
              >
                Submit
              </Button>
              <Button
                _hover={{ opacity: 0.5 }}
                bg="#AC3116"
                size="sm"
                color="white"
                onClick={() => router.push("../home")}
              >
                Cancel
              </Button>
            </Stack>
          </div>
        </div>
      </div>
    </Layout>
  );
}
