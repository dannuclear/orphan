package ru.bisoft.orphan.domain;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Person {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String snils;
    private String surname;
    private String firstname;
    private String patronymic;
    private LocalDate birthday;
    private String phone;
    private String email;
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
    private Integer queueNumber;
    private String residentAddress;

    @ManyToOne
    private Category category;
    
    @ManyToOne
    private SocialInstitution socialInstitution;

    private String comment;
    private Boolean archive;
    private String archiveReason;

    private Boolean courtDecision;
    private Boolean svo;
    private Boolean disabledChild;
}
