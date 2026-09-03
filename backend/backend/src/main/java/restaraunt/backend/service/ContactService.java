package restaraunt.backend.service;

import restaraunt.backend.entity.Contact;
import restaraunt.backend.repository.ContactRepository;
//import restaraunt.backend.repository.ContactRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContactService {

    private final ContactRepository repository;

    public ContactService(ContactRepository repository) {
        this.repository = repository;
    }

    public Contact createMessage(Contact message) {
        return repository.save(message);
    }

    public List<Contact> getAllMessages() {
        return repository.findAll();
    }
}
