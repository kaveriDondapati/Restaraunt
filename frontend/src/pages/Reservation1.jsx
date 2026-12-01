import React, { useState } from "react";

const emptyReservation = {
    name: "",
    phone: "",
    date: "",
    time: "",
    tableNo: "",
    capacity: ""
};

function Reservation() {
    const [reservation, setReservation] = useState(emptyReservation);
    const [status, setStatus] = useState(null);

    const handleChange = (e) => {
        setReservation({
            ...reservation,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus(null);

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

            setStatus('success');
            setReservation(emptyReservation);
        } catch (error) {
            console.error("Reservation error:", error);
            setStatus('error');
        }
    };

    return (
        <div className="reservation-page">
            <div className="reservation-layout">
                <div className="reservation-aside">
                    <p className="eyebrow">Reservations</p>
                    <h1>Hold a table</h1>
                    <p className="lede">
                        Tell us when you’re coming. We’ll keep the seats and confirm by phone.
                    </p>
                    <ul className="aside-list">
                        <li>Parties of eight or more, call the restaurant.</li>
                        <li>We hold tables for 15 minutes past the booking.</li>
                        <li>Weekends fill up — book the day before if you can.</li>
                    </ul>
                </div>

                <form className="reserve-form" onSubmit={handleSubmit}>
                    {status === 'success' && (
                        <p className="form-banner success" role="status">
                            Table reserved. We’ll see you then.
                        </p>
                    )}
                    {status === 'error' && (
                        <p className="form-banner error" role="alert">
                            We couldn’t save that booking. Please try again.
                        </p>
                    )}

                    <div className="form-group">
                        <label htmlFor="reserveName">Name</label>
                        <input
                            id="reserveName"
                            type="text"
                            name="name"
                            placeholder="Your name"
                            value={reservation.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="reservePhone">Phone</label>
                        <input
                            id="reservePhone"
                            type="tel"
                            name="phone"
                            value={reservation.phone}
                            onChange={handleChange}
                            placeholder="Phone number"
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="reserveDate">Date</label>
                            <input
                                id="reserveDate"
                                type="date"
                                name="date"
                                value={reservation.date}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="reserveTime">Time</label>
                            <input
                                id="reserveTime"
                                type="time"
                                name="time"
                                value={reservation.time}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="reserveTable">Table number</label>
                            <input
                                id="reserveTable"
                                type="number"
                                name="tableNo"
                                placeholder="12"
                                min="1"
                                value={reservation.tableNo}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="reserveCapacity">Guests</label>
                            <input
                                id="reserveCapacity"
                                type="number"
                                name="capacity"
                                placeholder="2"
                                min="1"
                                value={reservation.capacity}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary">
                        Reserve table
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Reservation;
