package ru.bisoft.orphan.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

import ru.bisoft.orphan.domain.Person;
import ru.bisoft.orphan.service.dto.CreatePersonRequest;
import ru.bisoft.orphan.service.dto.UpdatePersonRequest;

@Mapper
public interface PersonMapper {

    Person toDomain(CreatePersonRequest dto);

    void updateFromDto(UpdatePersonRequest dto, @MappingTarget Person person);
}
