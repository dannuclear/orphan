package ru.bisoft.orphan.repository.specs;

import java.util.Collection;

import org.apache.commons.collections4.CollectionUtils;
import org.apache.commons.lang3.StringUtils;
import org.springframework.data.jpa.domain.Specification;

import jakarta.persistence.criteria.Expression;
import jakarta.persistence.criteria.Predicate;
import ru.bisoft.orphan.domain.Person;
import ru.bisoft.orphan.utils.StringHelper;

public class PersonSpec {
    public static <T> Specification<T> byQuery(String q) {
        return (root, query, cb) -> {
            if (StringUtils.isEmpty(q))
                return cb.conjunction();
            String normalized = q.trim().toUpperCase();
            String transliterated = StringHelper.transliterate(normalized);

            Expression<String> surname = cb.upper(cb.coalesce(root.get("surname"), ""));
            Expression<String> firstname = cb.upper(cb.coalesce(root.get("firstname"), ""));
            Expression<String> patronymic = cb.upper(cb.coalesce(root.get("patronymic"), ""));

            Predicate p1 = cb.or(
                    cb.like(surname, "%" + normalized + "%"),
                    cb.like(firstname, "%" + normalized + "%"),
                    cb.like(patronymic, "%" + normalized + "%"));

            Predicate p2 = cb.or(
                    cb.like(surname, "%" + transliterated + "%"),
                    cb.like(firstname, "%" + transliterated + "%"),
                    cb.like(patronymic, "%" + transliterated + "%"));

            return cb.or(p1, p2);
        };
    }

    public static Specification<Person> byCategoryIds(Collection<Integer> ids) {
        return (root, query, cb) -> {
            if (CollectionUtils.isEmpty(ids))
                return cb.conjunction();
            return cb.in(root.get("category").get("id")).value(ids);
        };
    }

    public static Specification<Person> bySocialInstitutionIds(Collection<Integer> ids) {
        return (root, query, cb) -> {
            if (CollectionUtils.isEmpty(ids))
                return cb.conjunction();
            return cb.in(root.get("socialInstitution").get("id")).value(ids);
        };
    }

    public static Specification<Person> courtDecision() {
        return (root, query, cb) -> {
            return root.get("courtDecision").equalTo(true);
        };
    }

    public static Specification<Person> noArchive() {
        return (root, query, cb) -> {
            return root.get("archive").equalTo(false);
        };
    }

    public static Specification<Person> svo() {
        return (root, query, cb) -> {
            return root.get("svo").equalTo(false);
        };
    }

    public static Specification<Person> disabledChild() {
        return (root, query, cb) -> {
            return root.get("disabledChild").equalTo(false);
        };
    }
}
