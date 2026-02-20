package ru.bisoft.orphan.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

import ru.bisoft.orphan.domain.User;

@Transactional(readOnly = true)
public interface UserRepository extends JpaRepository<User, Integer> {

    Optional<User> findByUsername(String username);

    @Override
    Page<User> findAll(Pageable pageable);

    @Query("UPDATE User u SET u.password = ?2 WHERE u.id = ?1")
    void updatePassword(Integer id, String encoded);

    Boolean existsByUsername(String username);
}
