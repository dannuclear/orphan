package ru.bisoft.orphan.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class UserDTO {
    public static final String PASSWORD_PLACEHOLDER = "*********";

    private Integer id;
    private String username;
    private String password;
    private Boolean enabled;

    private String surname;
    private String firstName;
    private String patronymic;

    private String authorityString;

    public String[] getAuthorities() {
        if (authorityString == null)
            return new String[0];
        return authorityString.split(",");
    }
}