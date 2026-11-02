package com.example.proyecto.controller;

import com.example.proyecto.dto.LoginRequest;
import com.example.proyecto.dto.LoginResponse;
import com.example.proyecto.dto.RegistroRequest;
import com.example.proyecto.entities.Usuario;
import com.example.proyecto.security.JwtUtil;
import com.example.proyecto.service.UsuarioService;
import com.example.proyecto.util.RolesEnum;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UsuarioService usuarioService;

    public AuthController(AuthenticationManager authenticationManager,
                          JwtUtil jwtUtil,
                          UsuarioService usuarioService) {
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
        this.usuarioService = usuarioService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest loginRequest) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequest.getEmail(), loginRequest.getPassword()));
        } catch (Exception ex) {
            throw new BadCredentialsException("Email o contraseña incorrectos");
        }

        String token = jwtUtil.generarToken(loginRequest.getEmail());
        return ResponseEntity.ok(new LoginResponse(token, loginRequest.getEmail()));
    }

    /** Registro público: el rol siempre es USER, sin importar lo que envíe el cliente. */
    @PostMapping("/registro")
    public ResponseEntity<Usuario> registrar(@Valid @RequestBody RegistroRequest request) {
        Usuario nuevo = new Usuario();
        nuevo.setNombre(request.getNombre().trim());
        nuevo.setEmail(request.getEmail().trim());
        nuevo.setPassword(request.getPassword());
        nuevo.setRole(RolesEnum.USER);
        return ResponseEntity.status(HttpStatus.CREATED).body(usuarioService.guardar(nuevo));
    }

    /** Devuelve el usuario dueño del token (requiere estar autenticado). */
    @GetMapping("/me")
    public ResponseEntity<Usuario> me(@AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(usuario);
    }
}