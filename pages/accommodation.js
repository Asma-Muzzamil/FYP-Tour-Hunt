import { useState, useEffect } from "react";
import Layout from "../components/layout";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import { Button } from "@chakra-ui/react";

export default function Accommodation() {
  const [rooms, setRooms] = useState(1);
  const [a, setA] = useState();
  const router = useRouter();

  useEffect(() => {
    setA(JSON.parse(localStorage.getItem("currentService")).service);
    console.log(JSON.parse(localStorage.getItem("currentService")).service);
  }, []);

  // Helper function to capitalize the first character
  const capitalizeFirstChar = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <Layout>
      {a && (
        <div
          style={{
            borderRadius: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "2%",
          }}
        >
          <div style={{ backgroundColor: "#143E56", borderRadius: 10 }}>
            <div>
              <img
                style={{ height: 400, width: 680, borderRadius: 10 }}
                src="/images/AccommodatorGuestHouse.jpg"
              />
            </div>
            <div style={{ padding: 30 }}>
              <div>
                <p style={{ fontWeight: "bold", fontSize: 20 }}>{a.name}</p>
              </div>
              <div style={{ paddingTop: 10, fontWeight: "bold" }}>
                <p>
                  Location:{" "}
                  {capitalizeFirstChar(a.city) +
                    ", " +
                    capitalizeFirstChar(a.province)}
                </p>
                <p>Room price per person: ${a.hotelRoomExpensePerPerson}</p>
                <div style={{ display: "flex" }}>
                  <p>Number of rooms you want:</p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "10%",
                      paddingLeft: 20,
                    }}
                  >
                    <img
                      onClick={() => {
                        if (rooms !== 1) setRooms(rooms - 1);
                      }}
                      src="/images/minus.png"
                      style={{ width: 10, height: 10 }}
                    />
                    <p>{rooms}</p>
                    <img
                      onClick={() => {
                        if (rooms < 2) setRooms(rooms + 1);
                      }}
                      src="/images/plus.png"
                      style={{ width: 10, height: 10 }}
                    />
                  </div>
                </div>
                <p>
                  Your total bill will be: $
                  {a.hotelRoomExpensePerPerson * rooms}
                </p>
              </div>
              <div style={{ marginTop: "3%" }}>
                <Button
                  onClick={() => {
                    localStorage.setItem(
                      "paymentPrice",
                      a.hotelRoomExpensePerPerson * rooms
                    );
                    router.push("../bookings/payment");
                  }}
                  bg="#2A656D"
                  color="white"
                  _hover={{ opacity: 0.5 }}
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
          <div></div>
        </div>
      )}
    </Layout>
  );
}
