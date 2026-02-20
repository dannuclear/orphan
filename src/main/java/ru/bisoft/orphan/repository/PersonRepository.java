package ru.bisoft.orphan.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

import ru.bisoft.orphan.domain.Person;

@Transactional(readOnly = false)
public interface PersonRepository extends JpaRepository<Person, Long>, JpaSpecificationExecutor<Person> {

    @Override
    @EntityGraph(attributePaths = { "category", "socialInstitution" })
    Page<Person> findAll(Specification<Person> spec, Pageable pageable);

    @Override
    @EntityGraph(attributePaths = { "category", "socialInstitution" })
    Optional<Person> findById(Long id);

    boolean existsBySnils(String snils);

    boolean existsByInn(String inn);

    Optional<Person> findByInn(String inn);

    Optional<Person> findBySnils(String snils);

    @Transactional
    @Modifying
    @Query(value = """
            UPDATE person p
            SET queue_number = sub.rn
            FROM (
                SELECT id, ROW_NUMBER() OVER (ORDER BY birthday ASC) AS rn
                FROM person
                WHERE queued = true
            ) sub
            WHERE p.id = sub.id;

            UPDATE person
            SET queue_number = NULL
            WHERE queued = FALSE;
            """, nativeQuery = true)
    void refreshQueue();
}
