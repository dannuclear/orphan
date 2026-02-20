package ru.bisoft.orphan.rest.controller;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.SortDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;
import ru.bisoft.orphan.domain.SocialInstitution;
import ru.bisoft.orphan.repository.SocialInstitutionRepository;

@RestController
@RequestMapping("/api/v1/social-institutions")
@RequiredArgsConstructor
public class SocialInstitutionController {

    private final SocialInstitutionRepository repository;

    @GetMapping
    public Page<SocialInstitution> findAll(@ParameterObject @SortDefault(value = "id") Pageable pageable) {
        return repository.findAll(pageable);
    }

    @GetMapping("{id:\\d+}")
    public ResponseEntity<SocialInstitution> findById(@PathVariable Integer id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public SocialInstitution create(@RequestBody SocialInstitution entity) {
        entity.setId(null);
        return repository.save(entity);
    }

    @PutMapping("{id:\\d+}")
    public ResponseEntity<SocialInstitution> update(
            @PathVariable Integer id,
            @RequestBody SocialInstitution request) {
        return repository.findById(id)
                .map(existing -> {
                    existing.setName(request.getName());
                    return ResponseEntity.ok(repository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("{id:\\d+}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
