package com.codeglofix.HotelBackend.repository;

import com.codeglofix.HotelBackend.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserId(Long userId);

    List<Booking> findByRoomId(Long roomId);

    List<Booking> findByStatus(Booking.BookingStatus status);

    List<Booking> findByCheckInBetween(LocalDate start, LocalDate end);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.status = 'CONFIRMED'")
    Long countActiveBookings();

    @Query("SELECT SUM(p.amount) FROM Payment p WHERE p.status = 'COMPLETED' " +
           "AND MONTH(p.paidAt) = :month AND YEAR(p.paidAt) = :year")
    Double getMonthlyRevenue(@Param("month") int month, @Param("year") int year);
}
