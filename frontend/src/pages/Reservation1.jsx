import React, { useState } from "react";
// import "./Reservation1.css";

function Reservation() {
    const [reservation, setReservation] = useState({
        name: "",
        date: "",
        time: "",
        tableNo: "",
        capacity: ""
    });

    const handleChange = (e) => {
        setReservation({
            ...reservation,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:8080/api/reservations",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(reservation)
                }
            );

            if (!response.ok) {
                throw new Error("Reservation failed");
            }

            const data = await response.json();

            console.log("Saved reservation:", data);

            alert("Table Reserved Successfully!");

            setReservation({
                name: "",
                date: "",
                time: "",
                tableNo: "",
                capacity: ""
            });

        } catch (error) {
            console.error("Reservation error:", error);
            alert("Failed to reserve table");
        }
    };

    return (
        <div className="reservation-page">

            <h1>Make a Reservation</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={reservation.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="date"
                    value={reservation.date}
                    onChange={handleChange}
                    required
                />

                <input
                    type="time"
                    name="time"
                    value={reservation.time}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="tableNo"
                    placeholder="Table Number"
                    value={reservation.tableNo}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="capacity"
                    placeholder="No. of Persons"
                    value={reservation.capacity}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Reserve Table
                </button>

            </form>

        </div>
    );
}

export default Reservation;