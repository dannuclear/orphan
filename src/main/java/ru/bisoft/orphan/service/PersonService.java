package ru.bisoft.orphan.service;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.Optional;

import org.apache.commons.collections4.CollectionUtils;
import org.apache.commons.lang3.StringUtils;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.Assert;
import org.springframework.validation.annotation.Validated;

import jakarta.validation.Valid;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import ru.bisoft.orphan.domain.Person;
import ru.bisoft.orphan.mapper.PersonMapper;
import ru.bisoft.orphan.repository.PersonRepository;
import ru.bisoft.orphan.repository.specs.PersonSpec;
import ru.bisoft.orphan.service.dto.CreatePersonRequest;
import ru.bisoft.orphan.service.dto.UpdatePersonRequest;
import ru.bisoft.orphan.service.exception.InnAlreadyExistsException;
import ru.bisoft.orphan.service.exception.PersonNotFoundException;
import ru.bisoft.orphan.service.exception.SnilsAlreadyExistsException;

@Service
@Log4j2
@Validated
@RequiredArgsConstructor
public class PersonService {
    private final PersonRepository personRepository;
    private final PersonMapper personMapper;

    public Page<Person> findAll(Parameters parameters, Pageable pageable) {
        return personRepository.findAll(parameters.spec(), pageable);
    }

    public Optional<Person> findById(Long id) {
        Assert.notNull(id, "Person ID must be present");
        return personRepository.findById(id);
    }

    public Person getById(Long id) {
        return findById(id).orElseThrow(() -> new PersonNotFoundException(id));
    }

    @Transactional
    public Person create(@Valid CreatePersonRequest dto) {
        Assert.notNull(dto, "Person must be present");

        personRepository.findBySnils(dto.getSnils()).ifPresent(p -> {
            log.warn("Create failed. SNILS already exists: {}", dto.getSnils());
            throw new SnilsAlreadyExistsException(dto.getSnils());
        });

        if (StringUtils.isNotBlank(dto.getInn())) {
            personRepository.findByInn(dto.getInn()).ifPresent(p -> {
                log.warn("Create failed. INN already exists: {}", dto.getInn());
                throw new InnAlreadyExistsException(dto.getInn());
            });
        }
        Person toSave = personMapper.toDomain(dto);
        if (toSave.getQueued() == null)
            toSave.setQueued(true);

        Person saved = personRepository.save(toSave);

        log.info("Person created successfully. id={}", saved.getId());

        personRepository.refreshQueue();
        return saved;
    }

    @Transactional
    public Person update(Long id, @Valid UpdatePersonRequest dto) {
        Assert.notNull(id, "Person id must be present");
        Assert.notNull(dto, "Person must be present");
        log.info("Updating person. id={}", id);

        Person person = getById(id);

        personRepository.findBySnils(dto.getSnils())
                .filter(p -> !p.getId().equals(id))
                .ifPresent(p -> {
                    log.warn("Update failed. SNILS conflict: id={}, snils={}", id, dto.getSnils());
                    throw new SnilsAlreadyExistsException(dto.getSnils());
                });

        if (StringUtils.isNotBlank(dto.getInn())) {
            personRepository.findByInn(dto.getInn())
                    .filter(p -> !p.getId().equals(id))
                    .ifPresent(p -> {
                        log.warn("Update failed. INN conflict: id={}, inn={}", id, dto.getInn());
                        throw new InnAlreadyExistsException(dto.getInn());
                    });
        }

        personMapper.updateFromDto(dto, person);
        Person saved = personRepository.save(person);

        log.info("Person updated successfully. id={}", saved.getId());

        personRepository.refreshQueue();
        return saved;
    }

    @Data
    @NoArgsConstructor
    public final static class Parameters {
        private String q;
        private Collection<Integer> categoryIds;
        private Collection<Integer> socialInstitutionIds;
        private Boolean courtDecision;
        private Boolean archive;
        private Boolean svo;
        private Boolean disabledChild;

        public Specification<Person> spec() {
            List<Specification<Person>> specs = new ArrayList<>();
            if (!CollectionUtils.isEmpty(categoryIds))
                specs.add(PersonSpec.byCategoryIds(categoryIds));
            if (!CollectionUtils.isEmpty(socialInstitutionIds))
                specs.add(PersonSpec.bySocialInstitutionIds(socialInstitutionIds));
            if (StringUtils.isNotEmpty(q))
                specs.add(PersonSpec.byQuery(q));
            if (courtDecision != null && courtDecision)
                specs.add(PersonSpec.courtDecision());
            if (svo != null && svo)
                specs.add(PersonSpec.svo());
            if (disabledChild != null && disabledChild)
                specs.add(PersonSpec.disabledChild());
            if (archive == null || !archive)
                specs.add(PersonSpec.noArchive());
            return Specification.allOf(specs);
        }
    }
}
