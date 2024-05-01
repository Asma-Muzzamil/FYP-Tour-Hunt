import { useState, useEffect } from "react";
import Layout from "../components/layout";
import { Button } from "@chakra-ui/react";
import { useRouter } from "next/router";

export default function Accommodation() {
  const [seats, setSeats] = useState(1);
  const [t, setT] = useState();
  const router = useRouter();

  useEffect(() => {
    setT(JSON.parse(localStorage.getItem("currentService")).service);
    console.log(JSON.parse(localStorage.getItem("currentService")).service);
  }, []);

  // Helper function to capitalize the first character
  const capitalizeFirstChar = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <Layout>
      {t && (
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
                src="/images/Bus.jpg"
              />
            </div>
            <div style={{ padding: 30 }}>
              <div>
                <p style={{ fontWeight: "bold", fontSize: 20 }}>{t.name}</p>
              </div>
              <div style={{ paddingTop: 10, fontWeight: "bold" }}>
                <p>
                  Location: {capitalizeFirstChar(t.city + ", " + t.province)}
                </p>
                <p>Seat price per person: ${t.seatPricePerPerson}</p>
                <div style={{ display: "flex" }}>
                  <p>Number of seats you want:</p>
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
                        if (seats !== 1) setSeats(seats - 1);
                      }}
                      src="/images/minus.png"
                      style={{ width: 10, height: 10 }}
                    />
                    <p>{seats}</p>
                    <img
                      onClick={() => {
                        setSeats(seats + 1);
                      }}
                      src="/images/plus.png"
                      style={{ width: 10, height: 10 }}
                    />
                  </div>
                </div>
                <p>Your total bill will be: ${t.seatPricePerPerson * seats}</p>
              </div>
              <div style={{ marginTop: "3%" }}>
                <Button
                  onClick={() => {
                    localStorage.setItem(
                      "paymentPrice",
                      t.seatPricePerPerson * seats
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
