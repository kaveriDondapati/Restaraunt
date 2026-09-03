package restaraunt.backend.controller;

import restaraunt.backend.entity.Reservation;
import restaraunt.backend.service.ReservationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins = "http://localhost:5173")
public class ReservationConntroller {

    private final ReservationService service;

    public ReservationConntroller(ReservationService service) {
        this.service = service;
    }

    @PostMapping
    public Reservation createReservation(@RequestBody Reservation reservation) {
        return service.createReservation(reservation);
    }

    @GetMapping
    public List<Reservation> getAllReservations() {
        return service.getAllReservations();
    }
}
