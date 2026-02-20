package ru.bisoft.orphan.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.transaction.annotation.Transactional;

import ru.bisoft.orphan.domain.SocialInstitution;

@Transactional(readOnly = false)
public interface SocialInstitutionRepository extends JpaRepository<SocialInstitution, Integer>, JpaSpecificationExecutor<SocialInstitution> {

}
