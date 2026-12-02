package com.example.proyecto.config;

import com.example.proyecto.entities.Usuario;
import com.example.proyecto.service.UsuarioService;
import com.example.proyecto.util.RolesEnum;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UsuarioService usuarioService;

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${app.admin.password}")
    private String adminPassword;

    public DataInitializer(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @Override
    public void run(String... args) {
        if (adminPassword == null || adminPassword.isBlank()) {
            log.info("ADMIN_PASSWORD no definido: no se crea el administrador inicial");
            return;
        }
        boolean existe = usuarioService.listarTodos().stream()
                .anyMatch(u -> adminEmail.equalsIgnoreCase(u.getEmail()));
        if (existe) {
            return;
        }
        Usuario admin = new Usuario();
        admin.setNombre("Administrador");
        admin.setEmail(adminEmail);
        admin.setPassword(adminPassword);   // mínimo 6 caracteres; el servicio la cifra
        admin.setRole(RolesEnum.ADMIN);
        usuarioService.guardar(admin);
        log.info("Administrador inicial creado: {}", adminEmail);
    }
}