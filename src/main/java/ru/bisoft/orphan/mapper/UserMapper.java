package ru.bisoft.orphan.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import ru.bisoft.orphan.domain.User;
import ru.bisoft.orphan.dto.UserDTO;

@Mapper
public interface UserMapper {

    User toDomain(UserDTO dto);

    @Mapping(target = "password", constant = UserDTO.PASSWORD_PLACEHOLDER)
    UserDTO toDto(User user);

    @Mapping(target = "password", ignore = true)
    void updateUserFromDto(UserDTO dto, @MappingTarget User user);
}
