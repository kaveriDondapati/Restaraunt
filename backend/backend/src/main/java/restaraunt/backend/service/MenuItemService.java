package restaraunt.backend.service;

import restaraunt.backend.entity.MenuItem;
import restaraunt.backend.repository.MenuItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuItemService {

    private final MenuItemRepository repository;

    public MenuItemService(MenuItemRepository repository) {
        this.repository = repository;
    }

    public List<MenuItem> getAllMenuItems() {
        return repository.findAll();
    }

    public MenuItem getMenuItemById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Menu item not found"));
    }

    public MenuItem createMenuItem(MenuItem menuItem) {
        return repository.save(menuItem);
    }

    public MenuItem updateMenuItem(Long id, MenuItem menuItem) {

        MenuItem existing = getMenuItemById(id);

        existing.setName(menuItem.getName());
        existing.setDescription(menuItem.getDescription());
        existing.setPrice(menuItem.getPrice());
        existing.setCategory(menuItem.getCategory());
        existing.setImage(menuItem.getImage());

        return repository.save(existing);
    }

    public void deleteMenuItem(Long id) {

        if (!repository.existsById(id)) {
            throw new RuntimeException("Menu item not found");
        }

        repository.deleteById(id);
    }
}
