package com.example.proyecto;

import com.example.proyecto.entities.Usuario;
import com.example.proyecto.repositories.UsuarioRepository;
import com.example.proyecto.util.RolesEnum;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class ProyectoApplication {

	public static void main(String[] args) {
		SpringApplication.run(ProyectoApplication.class, args);
	}

	@Bean
	CommandLineRunner commandLineRunner(
			UsuarioRepository usuarioRepository,
			PasswordEncoder passwordEncoder) {
		return args -> {
			if (usuarioRepository.findByEmail("admin@mantenpro.com").isEmpty()) {
				Usuario admin = new Usuario();
				admin.setNombre("Admin MantenPro");
				admin.setEmail("admin@mantenpro.com");
				admin.setPassword(passwordEncoder.encode("admin123"));
				admin.setRole(RolesEnum.ADMIN);
				usuarioRepository.save(admin);
			}
		};
	}
}
