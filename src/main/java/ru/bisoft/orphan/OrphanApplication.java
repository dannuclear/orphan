package ru.bisoft.orphan;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.web.config.EnableSpringDataWebSupport;
import org.springframework.data.web.config.EnableSpringDataWebSupport.PageSerializationMode;

// Анотация включает сериализацию обычного Page, возвращаемого репозиторием в стабильный PagedModel
@EnableSpringDataWebSupport(pageSerializationMode = PageSerializationMode.VIA_DTO)
@SpringBootApplication
public class OrphanApplication {

	public static void main(String[] args) {
		SpringApplication.run(OrphanApplication.class, args);
	}

}
