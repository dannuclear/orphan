package ru.bisoft.orphan.service.exception;

public class PersonNotFoundException extends RuntimeException {
    public PersonNotFoundException() {
        super("Человек не найден");
    }

    public PersonNotFoundException(Long id) {
        super("Человек с ID: %d не найден".formatted(id));
    }
}
