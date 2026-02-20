package ru.bisoft.orphan.service.exception;

public class SnilsAlreadyExistsException extends RuntimeException {
    public SnilsAlreadyExistsException() {
        super("СНИЛС уже существует");
    }

    public SnilsAlreadyExistsException(String snils) {
        super("СНИЛС: %s уже существует".formatted(snils));
    }
}
