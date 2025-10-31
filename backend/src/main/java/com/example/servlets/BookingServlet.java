package com.example.servlets;

import java.io.IOException;
import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.example.dao.BookingDao;
import com.example.model.Booking;

@WebServlet("/bookings")
public class BookingServlet extends HttpServlet {
    private BookingDao bookingDao = new BookingDao();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String idStr = request.getParameter("id");
        if (idStr != null && !idStr.isEmpty()) {
            int id = Integer.parseInt(idStr);
            Booking b = bookingDao.getBookingById(id);
            response.setContentType("application/json");
            if (b == null) { response.getWriter().write("null"); return; }
            String json = String.format(
                "{\"id\":%d,\"flightId\":%d,\"passengerId\":%d,\"seatClass\":\"%s\",\"seatNumber\":\"%s\",\"status\":\"%s\"}",
                b.getId(), b.getFlightId(), b.getPassengerId(), b.getSeatClass(), b.getSeatNumber(), b.getStatus()
            );
            response.getWriter().write(json);
            return;
        }

        String passengerIdStr = request.getParameter("passengerId");
        String flightIdStr = request.getParameter("flightId");

        List<Booking> bookings;
        if (flightIdStr != null && !flightIdStr.isEmpty()) {
            int flightId = Integer.parseInt(flightIdStr);
            bookings = bookingDao.getBookingsByFlightId(flightId);
        } else {
            int passengerId = passengerIdStr != null ? Integer.parseInt(passengerIdStr) : 0;
            bookings = bookingDao.getBookingsByPassengerId(passengerId);
        }

        response.setContentType("application/json");
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < bookings.size(); i++) {
            Booking b = bookings.get(i);
            sb.append(String.format(
                "{\"id\":%d,\"flightId\":%d,\"passengerId\":%d,\"seatClass\":\"%s\",\"seatNumber\":\"%s\",\"status\":\"%s\"}",
                b.getId(), b.getFlightId(), b.getPassengerId(), b.getSeatClass(), b.getSeatNumber(), b.getStatus()
            ));
            if (i < bookings.size() - 1) sb.append(",");
        }
        sb.append("]");
        response.getWriter().write(sb.toString());
    }

     @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        // Example: expects flightId, passengerId, seatClass, seatNumber, status as parameters
    int flightId = Integer.parseInt(request.getParameter("flightId"));
    int passengerId = Integer.parseInt(request.getParameter("passengerId"));
    String seatClass = request.getParameter("seatClass");
    String seatNumber = request.getParameter("seatNumber");
    String status = request.getParameter("status");

        // Seat availability check if seatNumber provided
        if (seatNumber != null && !seatNumber.isEmpty() && bookingDao.isSeatTaken(flightId, seatNumber)) {
            response.setContentType("application/json");
            response.getWriter().write("{\"success\":false,\"error\":\"SEAT_TAKEN\"}");
            return;
        }

        Booking booking = new Booking(0, flightId, passengerId, seatClass, seatNumber, status);
        int newBookingId = bookingDao.createBooking(booking);

        response.setContentType("application/json");
        response.getWriter().write("{\"success\":" + (newBookingId > 0) + ",\"id\":" + newBookingId + "}");
    }

     @Override
    protected void doDelete(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        // Expects bookingId as a parameter
        int bookingId = Integer.parseInt(request.getParameter("bookingId"));
        boolean success = bookingDao.deleteBooking(bookingId);

        response.setContentType("application/json");
        response.getWriter().write("{\"success\":" + success + "}");
    }
}