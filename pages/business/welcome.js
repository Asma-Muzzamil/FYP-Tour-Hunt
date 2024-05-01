import React from "react";
import CinematicSlider from "../../components/CinematicSlider";
import Layout from "../../components/layout";

export default function Welcome() {
  const images = [
    "../images/wl1.jpg",
    "../images/wl2.jpg",
    "../images/wl3.jpg",
    "../images/wl4.jpg",
    "../images/wl5.jpg",
    "../images/wl6.jpg",
    "../images/wl7.jpg",
    "../images/wl8.jpg",
  ]; // Replace with actual image paths
  const words = [
    "CANADA",
    "NORTH AMERICA",
    "AFRICA",
    "EUROPE",
    "SOUTH AMERICA",
    "AUSTRALIA",
    "ASIA",
    "SOUTH AFRICA",
  ]; // Replace with actual words

  return (
    <Layout>
      <CinematicSlider images={images} words={words} />
    </Layout>
  );
}
