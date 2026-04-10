package com.codeglofix.HotelBackend.service;

import com.codeglofix.HotelBackend.entity.Booking;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Async
    public void sendBookingConfirmation(String toEmail, Booking booking) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("Booking Confirmation - Palm Path Resort #" + booking.getId());
            message.setText(String.format("""
                    Dear Guest,

                    Your booking has been received and is pending confirmation.

                    Booking Details:
                    - Booking ID: #%d
                    - Room: %s
                    - Check-in: %s
                    - Check-out: %s
                    - Guests: %d
                    - Total Price: $%.2f

                    We will confirm your booking shortly.

                    Thank you for choosing Palm Path Resort!
                    """,
                    booking.getId(),
                    booking.getRoom().getName(),
                    booking.getCheckIn(),
                    booking.getCheckOut(),
                    booking.getGuests(),
                    booking.getTotalPrice()
            ));
            mailSender.send(message);
        } catch (Exception e) {
            log.error("Failed to send booking confirmation email", e);
        }
    }

    @Async
    public void sendBookingStatusUpdate(String toEmail, Booking booking) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("Booking Status Update - Palm Path Resort #" + booking.getId());
            message.setText(String.format("""
                    Dear Guest,

                    Your booking #%d status has been updated to: %s

                    Thank you for choosing Palm Path Resort!
                    """,
                    booking.getId(),
                    booking.getStatus().name()
            ));
            mailSender.send(message);
        } catch (Exception e) {
            log.error("Failed to send status update email", e);
        }
    }
}
