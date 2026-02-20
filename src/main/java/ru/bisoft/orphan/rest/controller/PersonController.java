package ru.bisoft.orphan.rest.controller;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort.Direction;
import org.springframework.data.web.SortDefault;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import ru.bisoft.orphan.domain.Person;
import ru.bisoft.orphan.service.PersonService;
import ru.bisoft.orphan.service.PersonService.Parameters;
import ru.bisoft.orphan.service.dto.CreatePersonRequest;
import ru.bisoft.orphan.service.dto.UpdatePersonRequest;

@Tag(name = "Ручка людей", description = "Обеспечивает работу с клиентами на учете")
@RestController
@RequestMapping("api/v1/persons")
@RequiredArgsConstructor
public class PersonController {
    private final PersonService personService;

    @GetMapping
    public Page<Person> findAll(
            @ParameterObject @SortDefault(value = "id", direction = Direction.DESC) Pageable pageable,
            @ParameterObject Parameters parameters) {
        return personService.findAll(parameters, pageable);
    }

    @GetMapping("{id:\\d+}")
    public Person findById(@PathVariable Long id) {
        return personService.getById(id);
    }

    @PostMapping
    public Person create(@RequestBody CreatePersonRequest dto) {
        return personService.create(dto);
    }

    @PutMapping("{id:\\d+}")
    public Person update(@PathVariable Long id, @RequestBody UpdatePersonRequest dto) {
        return personService.update(id, dto);
    }
}
