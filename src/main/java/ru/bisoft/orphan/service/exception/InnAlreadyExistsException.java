package ru.bisoft.orphan.service.exception;

public class InnAlreadyExistsException extends RuntimeException {
    public InnAlreadyExistsException() {
        super("ИНН уже существует");
    }

    public InnAlreadyExistsException(String inn) {
        super("ИНН: %s уже существует".formatted(inn));
    }
}
