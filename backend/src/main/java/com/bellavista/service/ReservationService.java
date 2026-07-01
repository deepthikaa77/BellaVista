package com.bellavista.service;

import com.bellavista.dto.ReservationDTO;
import com.bellavista.model.Reservation;
import com.bellavista.repository.ReservationRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ReservationService {

    private final ReservationRepository reservationRepository;

    public ReservationService(ReservationRepository reservationRepository) {
        this.reservationRepository = reservationRepository;
    }

    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }

    public Reservation createReservation(ReservationDTO dto) {
        Reservation reservation = new Reservation();
        reservation.setFirstName(dto.getFirstName());
        reservation.setLastName(dto.getLastName());
        reservation.setEmail(dto.getEmail());
        reservation.setPhone(dto.getPhone());
        reservation.setDate(dto.getDate());
        reservation.setTime(dto.getTime());
        reservation.setPartySize(dto.getPartySize());
        reservation.setOccasion(dto.getOccasion());
        reservation.setSpecialRequests(dto.getSpecialRequests());
        return reservationRepository.save(reservation);
    }

    public void deleteReservation(Long id) {
        reservationRepository.deleteById(id);
    }
}
