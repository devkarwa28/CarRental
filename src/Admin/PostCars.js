import axios from "axios";
import React, { useState } from "react";

const PostCars = () => {
  const [carName, setName] = useState("");
  const [hourlyRent, setRent] = useState("");
  const [transmission, setTrans] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [capacity, setCapacity] = useState("");
  const [fixCharge, setFixCharge] = useState("");
  const [rating, setRating] = useState("");
  const [trips, setTrips] = useState("");
  const [image, setImage] = useState("");

  const submitHandling = (e) => {
    e.preventDefault();
    axios
      .post(`http://localhost:4000/CarsDetail`, {
        carName,
        hourlyRent,
        transmission,
        fuelType,
        capacity,
        fixCharge,
        rating,
        trips,
        image,
      })
      .then(() => alert("Car detail added"))
      .catch((err) => console.log(err));
  };
  return (
    <>
      <div className="container add-cars py-5">
        <form className="w-50 m-auto shadow p-4" onSubmit={submitHandling}>
          <h1 className="text-center">Add Car Details</h1>
          <input
            type="text"
            name="carName"
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter Car Name"
            className="form-control"
          />
          <input
            type="text"
            name="hourlyRent"
            onChange={(e) => setRent(e.target.value)}
            placeholder="Enter Hourly Rent"
            className="form-control"
          />
          <input
            type="text"
            placeholder="Enter Transmission Type of Car"
            name="transmission"
            onChange={(e) => setTrans(e.target.value)}
            className="form-control"
          />
          <input
            type="text"
            name="fuelType"
            placeholder="Enter Fuel Type of Car"
            onChange={(e) => setFuelType(e.target.value)}
            className="form-control"
          />
          <input
            type="text"
            name="capacity"
            onChange={(e) => setCapacity(e.target.value)}
            placeholder="Enter Car's Seating Capacity"
            className="form-control"
          />
          <input
            type="text"
            name="fixCharge"
            onChange={(e) => setFixCharge(e.target.value)}
            placeholder="Enter Car Fix Charge"
            className="form-control"
          />
          <input
            type="text"
            name="rating"
            placeholder="Enter Car Rating"
            onChange={(e) => setRating(e.target.value)}
            className="form-control"
          />
          <input
            type="text"
            name="trips"
            onChange={(e) => setTrips(e.target.value)}
            placeholder="Enter Car's Total Trips"
            className="form-control"
          />
          <input
            type="text"
            name="image"
            onChange={(e) => setImage(e.target.value)}
            placeholder="Enter Image URL or Path"
            className="form-control"
          />
          <input
            type="submit"
            value="Submit"
            className="w-100 btn btn-primary"
          />
        </form>
      </div>
    </>
  );
};

export default PostCars;
