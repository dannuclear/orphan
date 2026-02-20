package ru.bisoft.orphan.domain;

import java.util.Collection;
import java.util.Collections;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.Stream;

import org.springframework.security.core.CredentialsContainer;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "users")
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class User implements UserDetails, CredentialsContainer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String surname;
    private String firstName;
    private String patronymic;

    private String username;

    private String password;
    @Builder.Default
    private Boolean enabled = true;

    private String authorityString;

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return internalAuthorities().stream().map(SimpleGrantedAuthority::new).toList();
    }

    private Set<String> internalAuthorities() {
        if (authorityString == null)
            return Collections.emptySet();
        return Set.of(authorityString.split(","));
    }

    public void setAuthorities(String... authorities) {
        if (authorities == null)
            this.authorityString = null;
        this.authorityString = Stream.of(authorities).collect(Collectors.joining(","));
    }

    @Override
    public boolean isAccountNonLocked() {
        return enabled == null ? true : enabled;
    }

    @Override
    public String getPassword() {
        return password;
    }

    @Override
    public String getUsername() {
        return username;
    }

    @Override
    public void eraseCredentials() {
        this.password = null;
    }
}
