package restaraunt.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import restaraunt.backend.entity.Admin;

import java.util.Optional;

public interface AdminRepository extends JpaRepository<Admin, Long> {

    Optional<Admin> findByEmail(String email);

    Optional<Admin> findByResetToken(String resetToken);
}
