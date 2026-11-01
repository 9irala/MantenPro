package com.example.proyecto.service;

import com.example.proyecto.exception.ResourceNotFoundException;
import com.example.proyecto.entities.OrdenRepuesto;
import com.example.proyecto.entities.OrdenMantenimiento;
import com.example.proyecto.entities.Repuesto;
import com.example.proyecto.repositories.OrdenRepuestoRepository;
import com.example.proyecto.repositories.OrdenMantenimientoRepository;
import com.example.proyecto.repositories.RepuestoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;


@Service
public class OrdenRepuestoService {

    private final OrdenRepuestoRepository ordenRepuestoRepository;
    private final OrdenMantenimientoRepository ordenRepository;
    private final RepuestoRepository repuestoRepository;

    public OrdenRepuestoService(
            OrdenRepuestoRepository ordenRepuestoRepository,
            OrdenMantenimientoRepository ordenRepository,
            RepuestoRepository repuestoRepository) {

        this.ordenRepuestoRepository = ordenRepuestoRepository;
        this.ordenRepository = ordenRepository;
        this.repuestoRepository = repuestoRepository;
    }

    public List<OrdenRepuesto> listarTodos() {
        return ordenRepuestoRepository.findAll();
    }

    public Optional<OrdenRepuesto> buscarPorId(Long id) {
        return ordenRepuestoRepository.findById(id);
    }

    @Transactional
    public OrdenRepuesto guardar(OrdenRepuesto ordenRepuesto) {

        Long ordenId = ordenRepuesto.getOrden().getId();
        Long repuestoId = ordenRepuesto.getRepuesto().getId();

        OrdenMantenimiento orden = ordenRepository.findById(ordenId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Orden de mantenimiento no encontrada"));

        Repuesto repuesto = repuestoRepository.findById(repuestoId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Repuesto no encontrado"));

        descontarStock(repuesto, ordenRepuesto.getCantidad());

        ordenRepuesto.setOrden(orden);
        ordenRepuesto.setRepuesto(repuesto);

        return ordenRepuestoRepository.save(ordenRepuesto);
    }

    @Transactional
    public OrdenRepuesto actualizar(
            Long id,
            OrdenRepuesto ordenRepuesto) {

        OrdenRepuesto existente =
                ordenRepuestoRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Registro de repuesto no encontrado"));

        Long ordenId = ordenRepuesto.getOrden().getId();
        Long repuestoId = ordenRepuesto.getRepuesto().getId();

        OrdenMantenimiento orden = ordenRepository.findById(ordenId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Orden de mantenimiento no encontrada"));

        Repuesto repuesto = repuestoRepository.findById(repuestoId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Repuesto no encontrado"));

        Repuesto anterior = existente.getRepuesto();
        int cantidadAnterior = existente.getCantidad();
        int cantidadNueva = ordenRepuesto.getCantidad();

        if (anterior.getId().equals(repuesto.getId())) {
          
            int disponible = repuesto.getStock() + cantidadAnterior;
            verificarStock(repuesto, disponible, cantidadNueva);
            repuesto.setStock(disponible - cantidadNueva);
        } else {
            verificarStock(repuesto, repuesto.getStock(), cantidadNueva);
            anterior.setStock(anterior.getStock() + cantidadAnterior);
            repuesto.setStock(repuesto.getStock() - cantidadNueva);
            repuestoRepository.save(anterior);
        }
        repuestoRepository.save(repuesto);

        existente.setCantidad(ordenRepuesto.getCantidad());
        existente.setOrden(orden);
        existente.setRepuesto(repuesto);

        return ordenRepuestoRepository.save(existente);
    }

    @Transactional
    public void eliminar(Long id) {
        OrdenRepuesto existente = ordenRepuestoRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Registro de repuesto no encontrado con id: " + id));

        Repuesto repuesto = existente.getRepuesto();
        repuesto.setStock(repuesto.getStock() + existente.getCantidad());
        repuestoRepository.save(repuesto);

        ordenRepuestoRepository.delete(existente);
    }

    private void descontarStock(Repuesto repuesto, int cantidad) {
        verificarStock(repuesto, repuesto.getStock(), cantidad);
        repuesto.setStock(repuesto.getStock() - cantidad);
        repuestoRepository.save(repuesto);
    }

    private void verificarStock(Repuesto repuesto, int disponible, int solicitado) {
        if (disponible < solicitado) {
            throw new IllegalArgumentException(
                    "Stock insuficiente de \"" + repuesto.getNombre() + "\": disponible "
                            + disponible + ", solicitado " + solicitado);
        }
    }
}
