package restaraunt.backend.controller;

import restaraunt.backend.entity.chef;
import restaraunt.backend.service.ChefService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chefs")
@CrossOrigin(origins = "http://localhost:5173")
public class ChefController {

    private final ChefService service;

    public ChefController(ChefService service) {
        this.service = service;
    }

    @GetMapping
    public List<chef> getAllChefs() {
        return service.getAllChefs();
    }

    @PostMapping
    public chef createChef(@RequestBody chef chef) {
        return service.createChef(chef);
    }
}
