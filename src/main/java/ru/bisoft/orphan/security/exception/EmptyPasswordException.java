package ru.bisoft.orphan.security.exception;

public class EmptyPasswordException extends Exception {
    public EmptyPasswordException() {
        super("Empty password not allowed");
    }
}
