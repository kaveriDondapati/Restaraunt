package restaraunt.backend.service;

import restaraunt.backend.entity.chef;
import restaraunt.backend.repository.ChefRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChefService {

    private final ChefRepository repository;

    public ChefService(ChefRepository repository) {
        this.repository = repository;
    }

    public List<chef> getAllChefs() {
        return repository.findAll();
    }

    public chef createChef(chef chef) {
        return repository.save(chef);
    }
}
