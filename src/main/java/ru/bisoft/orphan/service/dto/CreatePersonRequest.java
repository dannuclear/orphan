package ru.bisoft.orphan.service.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import ru.bisoft.orphan.domain.Category;
import ru.bisoft.orphan.domain.SocialInstitution;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CreatePersonRequest {
    @NotBlank
    @Size(min = 11, max = 14)
    private String snils;
    @NotBlank
    private String surname;
    @NotBlank
    private String firstname;
    private String patronymic;
    @NotNull
    private LocalDate birthday;
    private String phone;
    @Email
    private String email;
    @Size(max = 12)
    private String inn;
    private String passportSeries;
    private String passportNumber;
    private String passportIssuer;
    private String passportIssuerCode;
    private LocalDate passportIssueDate;
    private String passportBirthplace;
    private String educationalInstitution;
    private LocalDate educationalInstitutionGraduationDate;
    private LocalDate claimDate;
    private String decisionNumber;
    private LocalDate decisionDate;
    private String notificationNumber;
    private LocalDate notificationDate;
    private Boolean queued;
    private String residentAddress;
    private Category category;
    private SocialInstitution socialInstitution;
    private String comment;
    private Boolean archive;
    private String archiveReason;
    private Boolean courtDecision;
    private Boolean svo;
    private Boolean disabledChild;
}