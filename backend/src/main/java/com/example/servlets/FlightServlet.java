package com.example.servlets;

import java.io.IOException;
import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.example.dao.FlightDao;
import com.example.model.Flight;

@WebServlet("/flights")
public class FlightServlet extends HttpServlet {
    private FlightDao flightDao = new FlightDao();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String idParam = request.getParameter("id");
        if (idParam != null && !idParam.isEmpty()) {
            int id = Integer.parseInt(idParam);
            Flight f = flightDao.getFlightById(id);
            response.setContentType("application/json");
            if (f == null) {
                response.getWriter().write("null");
                return;
            }
            String json = String.format(
                "{\"id\":%d,\"flightNumber\":\"%s\",\"origin\":\"%s\",\"destination\":\"%s\",\"departureTime\":\"%s\",\"arrivalTime\":\"%s\",\"status\":\"%s\"}",
                f.getId(), f.getFlightNumber(), f.getOrigin(), f.getDestination(), f.getDepartureTime(), f.getArrivalTime(), f.getStatus()
            );
            response.getWriter().write(json);
            return;
        }
        String origin = request.getParameter("origin");
        String destination = request.getParameter("destination");
        String departureDate = request.getParameter("departureDate"); // format: YYYY-MM-DD

        List<Flight> flights;
        // If no filters provided, return all flights
        if ((origin == null || origin.isEmpty()) && (destination == null || destination.isEmpty()) && (departureDate == null || departureDate.isEmpty())) {
            flights = flightDao.getAllFlights();
        } else {
            flights = flightDao.searchFlights(origin, destination, departureDate);
        }

        response.setContentType("application/json");
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < flights.size(); i++) {
            Flight f = flights.get(i);
            sb.append(String.format(
                "{\"id\":%d,\"flightNumber\":\"%s\",\"origin\":\"%s\",\"destination\":\"%s\",\"departureTime\":\"%s\",\"arrivalTime\":\"%s\",\"status\":\"%s\"}",
                f.getId(), f.getFlightNumber(), f.getOrigin(), f.getDestination(), f.getDepartureTime(), f.getArrivalTime(), f.getStatus()
            ));
            if (i < flights.size() - 1) sb.append(",");
        }
        sb.append("]");
        response.getWriter().write(sb.toString());
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String flightNumber = request.getParameter("flightNumber");
        String origin = request.getParameter("origin");
        String destination = request.getParameter("destination");
        String departureTime = request.getParameter("departureTime"); // format: YYYY-MM-DD HH:mm:ss
        String arrivalTime = request.getParameter("arrivalTime");     // format: YYYY-MM-DD HH:mm:ss
        String status = request.getParameter("status");
        if (status == null || status.isEmpty()) status = "On-Time";

        Flight flight = new Flight(0, flightNumber, origin, destination, departureTime, arrivalTime, status);
        boolean success = flightDao.createFlight(flight);

        response.setContentType("application/json");
        response.getWriter().write("{\"success\":" + success + "}");
    }

    @Override
    protected void doPut(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        int id = Integer.parseInt(request.getParameter("id"));
        String flightNumber = request.getParameter("flightNumber");
        String origin = request.getParameter("origin");
        String destination = request.getParameter("destination");
        String departureTime = request.getParameter("departureTime");
        String arrivalTime = request.getParameter("arrivalTime");
        String status = request.getParameter("status");
        if (status == null || status.isEmpty()) status = "On-Time";

        Flight flight = new Flight(id, flightNumber, origin, destination, departureTime, arrivalTime, status);
        boolean success = flightDao.updateFlight(flight);

        response.setContentType("application/json");
        response.getWriter().write("{\"success\":" + success + "}");
    }

    @Override
    protected void doDelete(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        int id = Integer.parseInt(request.getParameter("id"));
        boolean success = flightDao.deleteFlight(id);

        response.setContentType("application/json");
        response.getWriter().write("{\"success\":" + success + "}");
    }
}