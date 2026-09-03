package restaraunt.backend.controller;

import restaraunt.backend.entity.Contact;
import restaraunt.backend.service.ContactService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactController {

    private final ContactService service;

    public ContactController(ContactService service) {
        this.service = service;
    }

    @PostMapping
    public Contact createMessage(
            @RequestBody Contact message) {

        return service.createMessage(message);
    }

    @GetMapping
    public List<Contact> getAllMessages() {
        return service.getAllMessages();
    }
}
