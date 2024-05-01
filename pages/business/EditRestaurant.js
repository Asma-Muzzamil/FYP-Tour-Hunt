import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect, useRef, useState } from "react";
import { useToast, VStack, HStack, Spinner, Button, Text, Image, FormControl, Input, FormLabel, Radio, RadioGroup } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Layout from "../../components/businessLayout";
import { useRouter } from "next/router";
import {
    ref as sRef,
    getDownloadURL,
    uploadBytesResumable,
    deleteObject,
} from "firebase/storage";
import { app, storage } from "../../components/firebase/firebase";
import axios from "axios";
import cuisineImg from "../../assets/Image/cuisine.png"
import {
    faClock,
    faHotel,
    faPhone,
    faPaperclip,
    faMoneyCheckDollar,
    faLocationDot,
    faAward
} from "@fortawesome/free-solid-svg-icons";
import NextImage from 'next/image';

export default function HotelRegisteration({restaurant}) {
    const [restname, setRestName] = useState(restaurant.name);
    const [cuisine, setCuisine] = useState(restaurant.cuisine);
    const [location, setLocation] = useState(restaurant.location);
    const [contact, setContact] = useState(restaurant.contact);
    const [OpeningHrs, setOpeningHrs] = useState(restaurant.opening_hours);
    const [reservation, setReservation] = useState(restaurant.reservation);
    const [images, setImages] = useState(restaurant.imageUrls || []);
    const [imageUrls, setImageUrls] = useState(restaurant.imageUrls || []);
    const fileInputRef = useRef();
    const loadingRef = useRef();
    const toast = useToast(); // Initialize Chakra UI toast
    const router = useRouter();

    useEffect(() => {
        loadingRef.current.style.display = "none";
    }, []);

    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const storageRef = sRef(storage, `RestaurantImages/${file.name}`);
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

    // Function to validate inputs
    const validateInputs = () => {
        // Regular expressions
        const lettersRegex = /^[a-zA-Z\s]+$/;
        const contactRegex = /^\d{11}$/;
        const locationRegex = /^[\w\s]+,[\w\s]+,[\w\s]+,[\w\s]+$/;
        const timeRegex = /^[a-zA-Z0-9\s:-]+$/;

    // Check for empty required fields
    if (!restname) {
        toast({
            description: "Hotel name is required",
            status: "error",
            position: "top",
            duration: 2000,
        });
        return false;
    }

    if (!contact) {
        toast({
            description: "Contact number is required",
            status: "error",
            position: "top",
            duration: 2000,
        });
        return false;
    }

    if (!location) {
        toast({
            description: "Location is required",
            status: "error",
            position: "top",
            duration: 2000,
        });
        return false;
    }

    if (!cuisine) {
        toast({
            description: "Cuisine input is required",
            status: "error",
            position: "top",
            duration: 2000,
        });
        return false;
    }

    if (!OpeningHrs) {
        toast({
            description: "Time is required",
            status: "error",
            position: "top",
            duration: 2000,
        });
        return false;
    }

    if (images.length === 0) {
        toast({
            description: "Please put one at least pic of your accomomdation site",
            status: "error",
            position: "top",
            duration: 2000,
        });
        return false;
    }

    if (!reservation) {
        toast({
            description: "Reservation is required",
            status: "error",
            position: "top",
            duration: 2000,
        });
        return false;
    }

        // Validate hotel name
        if (!lettersRegex.test(restname)) {
            toast({
                description: "Please enter a valid restaurant name",
                status: "error",
                position: "top",
                duration: 2000,
            });
            return false;
        }

        // Validate contact
        if (!contactRegex.test(contact)) {
            toast({
                description: "Please enter a valid contact number",
                status: "error",
                position: "top",
                duration: 2000,
            });
            return false;
        }

        // Validate location
        if ( !locationRegex.test(location)) {
            toast({
                description: "Please enter the location in the correct format of local strret , city , province , country",
                status: "error",
                position: "top",
                duration: 2000,
            });
            return false;
        }

        // Validate room type
        if (!lettersRegex.test(cuisine)) {
            toast({
                description: "Please enter valid cuisine types",
                status: "error",
                position: "top",
                duration: 2000,
            });
            return false;
        }

        // Validate Time
        if (!timeRegex.test(OpeningHrs)) {
            toast({
                description: "Please enter the time in a valid format (e.g., 9:00 am - 12:00 pm)",
                status: "error",
                position: "top",
                duration: 2000,
            });
            return false;
        }

        // All validations passed
        return true;
    };
    
    const handleSave = async (event) => {
        event.preventDefault();

        const isValid = validateInputs();
        if (!isValid) {
            return;
        }

        try {
            const userResponse = await axios.post(
                "http://127.0.0.1:8000/findUserUsingEmail",
                { email: localStorage.getItem("currentUser") }
              );
              const userId = userResponse.data._id;
              const _id = restaurant._id;
            // Make Axios POST request to your backend
            await axios.post("http://127.0.0.1:8000/editRestaurant", {
                _id,
                userId: userId,
                name: restname,
                cuisine: cuisine,
                location: location,
                contact: contact,
                opening_hours: OpeningHrs,
                reservation: reservation,
                imageUrls: imageUrls
            });

            toast({
                description: "Updated successfully",
                status: "success",
                duration: 5000,
                position: "top"
            });
            router.push("../business/RestaurantDashboard");
        } catch (error) {
            // Handle error if Axios request fails
            console.error("Error submitting restaurant form:", error);
            toast({
                description: "An error occurred while updating. Please try again later.",
                status: "error",
                duration: 2000,
                position: "top"
            });
        }
    }
    return (
        <Layout>
            <section className="registeration_page">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-12 ">
                            <div className="padding">
                                <div className="title">
                                    <h1 className="heading">Restaurant Registeration </h1>
                                </div>
                                <div className="form-div">
                                    <FormControl isRequired>
                                        <div className="same_div_first">
                                            <div className="col-12">
                                                <div className="same_side-div">
                                                    <FormLabel htmlFor="name" className="name-label">
                                                        Resturant Name
                                                    </FormLabel>
                                                    <div className="input-container">
                                                        <input type="name" className="same_side_input" value={restname}
                                                            onChange={(e) => {
                                                                setRestName(e.target.value);
                                                            }}
                                                            placeholder="Monal restaurant" />
                                                        <FontAwesomeIcon icon={faHotel} className="input-icon" />
                                                    </div>
                                                </div>

                                            </div>
                                            <div className="col-12">
                                                <div className="same_side-div margin-top_rows">
                                                    <FormLabel htmlFor="name" className="name-label">
                                                        Contact
                                                    </FormLabel>
                                                    <div className="input-container">
                                                        <input type="text" className="same_side_input" value={contact}
                                                            onChange={(e) => {
                                                                setContact(e.target.value);
                                                            }}
                                                            placeholder="01323433335" />
                                                        <FontAwesomeIcon icon={faPhone} className="input-icon" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="same_div_first">
                                            <div className="col-12">
                                                <div className="same_side-div margin-top_rows">
                                                    <FormLabel htmlFor="name" className="name-label name_margin_label">
                                                        Location
                                                    </FormLabel>
                                                    <div className="input-container">
                                                        <input type="name" className="same_side_input" value={location}
                                                            onChange={(e) => {
                                                                setLocation(e.target.value);
                                                            }}
                                                            placeholder="street,city,province,country" />
                                                        <FontAwesomeIcon icon={faLocationDot} className="input-icon" />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="col-12">
                                                <div className="same_side-div margin-top_rows">
                                                    <FormLabel htmlFor="name" className="name-label">
                                                        Cuisine
                                                    </FormLabel>
                                                    <div className="input-container">
                                                        <input type="name" className="same_side_input" value={cuisine}
                                                            onChange={(e) => {
                                                                setCuisine(e.target.value);
                                                            }}
                                                            placeholder="italian ,mexican ,pakistani" />
                                                        <NextImage src={cuisineImg} className="input-icon_img" alt="not found" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="same_div_first">
                                            <div className="col-12">
                                                <div className="same_side-div margin-top_rows">
                                                    <div className="input-container">
                                                        <div className="upload-container">
                                                            <VStack w="100%" mt="1%" alignItems="flex-start">
                                                                <FormLabel fontWeight="bold">Upload Images</FormLabel>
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
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="col-12">
                                                <div className="same_side-div margin-top_rows">
                                                    <FormLabel htmlFor="name" className="name-label name_margin_label">
                                                        Opening and Closing Hrs
                                                    </FormLabel>
                                                    <div className="input-container">
                                                        <input type="name" className="same_side_input" value={OpeningHrs}
                                                            onChange={(e) => {
                                                                setOpeningHrs(e.target.value);
                                                            }}
                                                            placeholder="9:00 am  - 12:00pm" />
                                                        <FontAwesomeIcon icon={faClock} className="input-icon" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="same_div_first">
                                            <div className="col-12">
                                                <div className="same_side-div margin-top_rows">
                                                    <FormLabel htmlFor="name" className="name-label">
                                                        Reservation
                                                    </FormLabel>
                                                    <div className="input-container">
                                                        <RadioGroup defaultValue={reservation} onChange={setReservation}>
                                                            <div className="radio-margin-top">
                                                            <Radio
                                                                size='lg'
                                                                colorScheme='rgb(20, 62, 86)'
                                                                name="availability"
                                                                value="available"
                                                            >
                                                                Available
                                                            </Radio>
                                                            </div>
                                                            <Radio
                                                                size='lg'
                                                                colorScheme='rgb(20, 62, 86)'
                                                                name="availability"
                                                                value="not available"
                                                            >
                                                                Not Available
                                                            </Radio>
                                                        </RadioGroup>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="button button_margin_rest">
                                            <button type="submit" className="Submit_Button" onClick={handleSave}>Save</button>
                                        </div>
                                    </FormControl>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}

export async function getServerSideProps(context) {
    const { id } = context.query;
    const response = await axios.get(
      `http://127.0.0.1:8000/getRestaurant/${id}`
    );
    const restaurant = response.data;
    return {
      props: {
        restaurant,
      },
    };
  }
