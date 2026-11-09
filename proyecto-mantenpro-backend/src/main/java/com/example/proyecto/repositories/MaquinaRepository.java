package com.example.proyecto.repositories;

import com.example.proyecto.entities.Maquina;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface MaquinaRepository extends JpaRepository<Maquina, Long> {

    @Query("""
            SELECT m FROM Maquina m
            LEFT JOIN m.tipoMaquina t
            WHERE LOWER(m.nombre) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(m.modelo) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(m.numeroSerie) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(m.estado) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(t.nombre) LIKE LOWER(CONCAT('%', :q, '%'))
            """)
    Page<Maquina> buscar(@Param("q") String q, Pageable pageable);
}