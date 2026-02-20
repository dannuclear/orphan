package ru.bisoft.orphan.service;

import java.nio.CharBuffer;
import java.util.Arrays;
import java.util.Optional;

import org.apache.commons.lang3.ArrayUtils;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.util.Assert;
import org.springframework.util.StringUtils;

import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import ru.bisoft.orphan.domain.User;
import ru.bisoft.orphan.repository.UserRepository;
import ru.bisoft.orphan.security.exception.UsernameAlreadyExistsException;
import ru.bisoft.orphan.service.exception.UserNotFoundException;

@Log4j2
@Service
@RequiredArgsConstructor
public class UserService implements UserDetailsService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Assert.hasLength(username, "Имя пользователя должно быть указано");
        log.debug("load user by username {}", username);
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User %s not found".formatted(username)));
    }

    public Page<User> findAll(Pageable pageable) {
        Assert.notNull(pageable, "Пагинация должна быть указана");
        return userRepository.findAll(pageable);
    }

    public Optional<User> findById(Integer id) {
        Assert.notNull(id, "ID должен быть указан");
        return userRepository.findById(id);
    }

    public User getByIdOrThrow(Integer id) {
        Assert.notNull(id, "ID должен быть указан");
        return userRepository.findById(id).orElseThrow(UserNotFoundException::new);
    }

    @PreAuthorize("hasRole('ADMIN')")
    public User createUser(
            String username,
            String rawPassword,
            String surname,
            String firstName,
            String patronymic,
            String[] authorities) {

        log.debug("Создание пользователя: username={}", username);
        Assert.hasText(username, "Имя пользователя обязательно");
        Assert.hasText(rawPassword, "Пароль обязателен");

        if (userRepository.existsByUsername(username)) {
            log.warn("Попытка создать пользователя с уже существующим username={}", username);
            throw new UsernameAlreadyExistsException(username);
        }

        // Собираем пользователя
        User user = User.builder()
                .username(username)
                .password(passwordEncoder.encode(rawPassword))
                .firstName(firstName)
                .surname(surname)
                .patronymic(patronymic)
                .enabled(true)
                .build();
        if (authorities != null)
            user.setAuthorities(authorities);

        // Сохраняем
        User saved = userRepository.save(user);

        log.info("Пользователь успешно создан: id={}, username={}", saved.getId(), saved.getUsername());
        return saved;
    }

    @PreAuthorize("hasRole('ADMIN')")
    public User updateUser(
            Integer userId,
            String username,
            String rawPassword,
            String surname,
            String firstName,
            String patronymic,
            Boolean enabled,
            String[] authorities) {
        log.debug("Обновление пользователя: userId={}, username={}", userId, username);
        Assert.notNull(userId, "ID пользователя обязателен");
        User user = userRepository.findById(userId)
                .orElseThrow(() -> {
                    log.warn("Пользователь не найден: id={}", userId);
                    return new UserNotFoundException(userId);
                });
        // Если меняем имя пользователя, надо проверить нет ли такого
        if (StringUtils.hasText(username) && !username.equals(user.getUsername())) {
            if (userRepository.existsByUsername(username)) {
                log.warn("Попытка изменить username на уже существующий: {}", username);
                throw new UsernameAlreadyExistsException(username);
            }
            user.setUsername(username);
        }
        // Если меняем пароль
        if (rawPassword != null && !rawPassword.isBlank()) {
            user.setPassword(passwordEncoder.encode(rawPassword));
        }
        user.setSurname(surname);
        user.setFirstName(firstName);
        user.setPatronymic(patronymic);
        user.setEnabled(enabled);

        /* Роли */
        if (authorities != null) {
            user.setAuthorities(authorities);
        }

        User savedUser = userRepository.save(user);

        log.info("Пользователь успешно обновлён: id={}, username={}", savedUser.getId(), savedUser.getUsername());

        return savedUser;
    }

    @PreAuthorize("hasRole('ADMIN')")
    public void delete(Integer userId) {
        Assert.notNull(userId, "ID пользователя обязателен");
        User user = userRepository.findById(userId)
                .orElseThrow(() -> {
                    log.warn("Пользователь не найден: id={}", userId);
                    return new UserNotFoundException(userId);
                });
        userRepository.delete(user);
    }

    public void updatePassword(Integer userId, char[] password) {
        if (ArrayUtils.isEmpty(password))
            throw new IllegalArgumentException("Пароль не может быть пустым");
        String encoded = passwordEncoder.encode(CharBuffer.wrap(password));
        Arrays.fill(password, '\0');
        userRepository.updatePassword(userId, encoded);
    }
}
