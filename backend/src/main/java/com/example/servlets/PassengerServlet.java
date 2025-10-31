package com.example.servlets;

import java.io.IOException;
import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.example.dao.PassengerDao;
import com.example.model.Passenger;

@WebServlet("/passengers")
public class PassengerServlet extends HttpServlet {
    private PassengerDao passengerDao = new PassengerDao();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String flightIdStr = request.getParameter("flightId");
        List<Passenger> passengers;
        if (flightIdStr != null && !flightIdStr.isEmpty()) {
            int flightId = Integer.parseInt(flightIdStr);
            passengers = passengerDao.getPassengersByFlightId(flightId);
        } else {
            passengers = passengerDao.getAllPassengers();
        }

        response.setContentType("application/json");
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < passengers.size(); i++) {
            Passenger p = passengers.get(i);
            sb.append(String.format(
                "{\"id\":%d,\"name\":\"%s\",\"email\":\"%s\",\"phone\":\"%s\"}",
                p.getId(), p.getName(), p.getEmail(), p.getPhone()
            ));
            if (i < passengers.size() - 1) sb.append(",");
        }
        sb.append("]");
        response.getWriter().write(sb.toString());
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        // Expects name, email, phone as parameters
        String name = request.getParameter("name");
        String email = request.getParameter("email");
        String phone = request.getParameter("phone");

    Passenger passenger = new Passenger(0, name, email, phone);
    int newId = passengerDao.createPassenger(passenger);

    response.setContentType("application/json");
    response.getWriter().write("{\"success\":" + (newId > 0) + ",\"id\":" + newId + "}");
    }

    @Override
    protected void doPut(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        // Expects id, name, email, phone as parameters
        int id = Integer.parseInt(request.getParameter("id"));
        String name = request.getParameter("name");
        String email = request.getParameter("email");
        String phone = request.getParameter("phone");

        Passenger passenger = new Passenger(id, name, email, phone);
        boolean success = passengerDao.updatePassenger(passenger);

        response.setContentType("application/json");
        response.getWriter().write("{\"success\":" + success + "}");
    }

     @Override
    protected void doDelete(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        // Expects id as a parameter
        int id = Integer.parseInt(request.getParameter("id"));
        boolean success = passengerDao.deletePassenger(id);

        response.setContentType("application/json");
        response.getWriter().write("{\"success\":" + success + "}");
    }
}