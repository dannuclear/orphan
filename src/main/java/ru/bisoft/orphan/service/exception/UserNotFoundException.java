package ru.bisoft.orphan.service.exception;

public class UserNotFoundException extends RuntimeException {
    public UserNotFoundException() {
        super("Пользователь не найден");
    }

    public UserNotFoundException(Integer id) {
        super("Пользователь с ID: %s не найден".formatted(id));
    }
}
