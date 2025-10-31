package com.example.servlets;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.mindrot.jbcrypt.BCrypt;

import com.example.dao.AtcUserDao;
import com.example.dao.PassengerDao;
import com.example.model.Passenger;

@WebServlet("/auth/signup")
public class AuthSignupServlet extends HttpServlet {
    private final PassengerDao passengerDao = new PassengerDao();
    private final AtcUserDao atcUserDao = new AtcUserDao();

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String role = request.getParameter("role");
        response.setContentType("application/json");

        if ("passenger".equals(role)) {
            String name = request.getParameter("name");
            String email = request.getParameter("email");
            String phone = request.getParameter("phone");
            if (email == null || email.isEmpty() || name == null || name.isEmpty()) {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                response.getWriter().write("{\"success\":false,\"error\":\"NAME_AND_EMAIL_REQUIRED\"}");
                return;
            }

            Passenger existing = passengerDao.findByEmail(email);
            int id;
            if (existing != null) {
                // Already exists; log in directly to improve UX
                id = existing.getId();
            } else {
                Passenger p = new Passenger(0, name, email, phone);
                id = passengerDao.createPassenger(p);
                if (id <= 0) {
                    response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
                    response.getWriter().write("{\"success\":false,\"error\":\"CREATE_PASSENGER_FAILED\"}");
                    return;
                }
            }
            HttpSession session = request.getSession(true);
            session.setAttribute("role", "passenger");
            session.setAttribute("passengerId", id);
            response.getWriter().write("{\"success\":true,\"role\":\"passenger\",\"passengerId\":" + id + "}");
            return;
        }

        if ("atc".equals(role)) {
            String username = request.getParameter("username");
            String password = request.getParameter("password");
            if (username == null || username.isEmpty() || password == null || password.isEmpty()) {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                response.getWriter().write("{\"success\":false,\"error\":\"USERNAME_AND_PASSWORD_REQUIRED\"}");
                return;
            }
            if (atcUserDao.findByUsername(username) != null) {
                response.setStatus(HttpServletResponse.SC_CONFLICT);
                response.getWriter().write("{\"success\":false,\"error\":\"USERNAME_EXISTS\"}");
                return;
            }
            String hash = BCrypt.hashpw(password, BCrypt.gensalt(10));
            int id = atcUserDao.create(username, hash, "ATC");
            if (id <= 0) {
                response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
                response.getWriter().write("{\"success\":false,\"error\":\"CREATE_ATC_FAILED\"}");
                return;
            }
            HttpSession session = request.getSession(true);
            session.setAttribute("role", "atc");
            session.setAttribute("atcUsername", username);
            response.getWriter().write("{\"success\":true,\"role\":\"atc\"}");
            return;
        }

        response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
        response.getWriter().write("{\"success\":false,\"error\":\"INVALID_ROLE\"}");
    }
}
