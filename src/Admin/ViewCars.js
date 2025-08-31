import axios from "axios";
import React, { useEffect, useState } from "react";

const ViewCars = () => {
  const [data, setData] = useState([]);
  const [carName, setName] = useState("");
  const [hourlyRent, setRent] = useState("");
  const [transmission, setTrans] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [capacity, setCapacity] = useState("");
  const [fixCharge, setFixCharge] = useState("");
  const [rating, setRating] = useState("");
  const [trips, setTrips] = useState("");
  const [image, setImage] = useState("");
  const [id, setId] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:4000/CarsDetail`)
      .then((res) => setData(res.data));
  });
  const deleteCar = (cid) => {
    axios
      .delete(`http://localhost:4000/CarsDetail/${cid}`)
      .then(() => alert("Car Detail Deleted"))
      .catch((err) => console(err));
  };
  const getOneCar = (cid) => {
    axios
      .get(`http://localhost:4000/CarsDetail/${cid}`)
      .then((res) => {
        setName(res.data.carName);
        setRent(res.data.hourlyRent);
        setTrans(res.data.transmission);
        setFuelType(res.data.fuelType);
        setCapacity(res.data.capacity);
        setFixCharge(res.data.fixCharge);
        setRating(res.data.rating);
        setTrips(res.data.trips);
        setImage(res.data.image);
        setId(res.data.id);
      })
      .catch((err) => console.log(err));
  };
  const submitOneCar = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:4000/CarsDetail/${id}`, {
        id,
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
      .then(() => alert("Car Detail Updated"))
      .catch((err) => console.log(err));
  };
  return (
    <>
      <div className="view-cars">
        <h1>Car Details</h1>
        <table className="table w-100 table-bordered">
          <thead className="text-center">
            <tr>
              <th>Name</th>
              <th>Hourly Rent</th>
              <th>Transmission Type</th>
              <th>Fuel Type</th>
              <th>Seating Capacity</th>
              <th>Fix Charge</th>
              <th>Rating</th>
              <th>Total Trips</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((car, index) => {
              return (
                <tr key={index}>
                  <td>{car.carName}</td>
                  <td>{car.hourlyRent}</td>
                  <td>{car.transmission}</td>
                  <td>{car.fuelType}</td>
                  <td>{car.capacity}</td>
                  <td>{car.fixCharge}</td>
                  <td>{car.rating}</td>
                  <td>{car.trips}</td>
                  <td>{car.image}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-primary me-2"
                      data-bs-toggle="modal"
                      data-bs-target="#update"
                      onClick={() => getOneCar(car.id)}
                    >
                      Edit <i class="fa-solid fa-pencil"></i>
                    </button>
                    <button
                      onClick={() => deleteCar(car.id)}
                      className="btn btn-danger"
                    >
                      Delete <i class="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div class="modal" tabindex="-1" id="update">
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title">Update Car Details</h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div class="modal-body">
                <form className="wshadow" onSubmit={submitOneCar}>
                  <input
                    type="text"
                    value={carName}
                    onChange={(e) => setName(e.target.value)}
                    name="carName"
                    placeholder="Enter Car Name"
                    className="form-control"
                  />
                  <input
                    type="text"
                    value={hourlyRent}
                    onChange={(e) => setRent(e.target.value)}
                    name="hourlyRent"
                    placeholder="Enter Hourly Rent"
                    className="form-control"
                  />
                  <input
                    type="text"
                    value={transmission}
                    onChange={(e) => setTrans(e.target.value)}
                    placeholder="Enter Transmission Type of Car"
                    name="transmission"
                    className="form-control"
                  />
                  <input
                    type="text"
                    value={fuelType}
                    onChange={(e) => setFuelType(e.target.value)}
                    name="fuelType"
                    placeholder="Enter Fuel Type of Car"
                    className="form-control"
                  />
                  <input
                    type="text"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    name="capacity"
                    placeholder="Enter Car's Seating Capacity"
                    className="form-control"
                  />
                  <input
                    type="text"
                    value={fixCharge}
                    onChange={(e) => setFixCharge(e.target.value)}
                    name="fixCharge"
                    placeholder="Enter Car Fix Charge"
                    className="form-control"
                  />
                  <input
                    type="text"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    name="rating"
                    placeholder="Enter Car Rating"
                    className="form-control"
                  />
                  <input
                    type="text"
                    value={trips}
                    onChange={(e) => setTrips(e.target.value)}
                    name="trips"
                    placeholder="Enter Car's Total Trips"
                    className="form-control"
                  />
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    name="image"
                    placeholder="Enter Car Image"
                    className="form-control"
                  />
                  <input
                    type="submit"
                    value="Submit"
                    className="w-100 btn btn-primary"
                  />
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="w-50 m-auto mt-5"></div>
      </div>
    </>
  );
};

export default ViewCars;
