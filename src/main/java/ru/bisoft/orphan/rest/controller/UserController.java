package ru.bisoft.orphan.rest.controller;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.SortDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import ru.bisoft.orphan.domain.User;
import ru.bisoft.orphan.dto.UserDTO;
import ru.bisoft.orphan.mapper.UserMapper;
import ru.bisoft.orphan.service.UserService;
import ru.bisoft.orphan.service.exception.UserNotFoundException;

@Tag(name = "Ручка пользователей", description = "Обеспечивает работу с пользователями")
@RestController
@RequiredArgsConstructor
@RequestMapping("api/v1/users")
public class UserController {
    private final UserService userService;
    private final UserMapper userMapper;

    @GetMapping
    public Page<UserDTO> findAll(
            @ParameterObject @SortDefault(value = "id") Pageable pageable,
            @RequestParam(required = false) String q) {
        return userService.findAll(pageable).map(userMapper::toDto);
    }

    @GetMapping("{id:\\d+}")
    public UserDTO findById(@PathVariable Integer id) {
        return userService.findById(id).map(userMapper::toDto).orElseThrow(UserNotFoundException::new);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UserDTO add(@RequestBody UserDTO dto) {

        User user = userService.createUser(
                dto.getUsername(),
                dto.getPassword(),
                dto.getSurname(),
                dto.getFirstName(),
                dto.getPatronymic(),
                dto.getAuthorities());

        return userMapper.toDto(user);
    }

    @PutMapping("{id:\\d+}")
    public UserDTO update(@PathVariable Integer id, @RequestBody UserDTO dto) {
        if (UserDTO.PASSWORD_PLACEHOLDER.equals(dto.getPassword()))
            dto.setPassword(null);
        User updated = userService.updateUser(id,
                dto.getUsername(),
                dto.getPassword(),
                dto.getSurname(),
                dto.getFirstName(),
                dto.getPatronymic(),
                dto.getEnabled(),
                dto.getAuthorities());

        return userMapper.toDto(updated);
    }

    @DeleteMapping("{id:\\d+}")
    public void delete(@PathVariable Integer id) {
        userService.delete(id);
    }

    @GetMapping("current")
    public UserDTO current(@AuthenticationPrincipal User user) {
        return userMapper.toDto(user);
    }
}