package restaraunt.backend.repository;

import restaraunt.backend.entity.chef;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ChefRepository extends JpaRepository<chef, Long> {
}
