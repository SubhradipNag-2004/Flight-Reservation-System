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
import com.example.model.AtcUser;
import com.example.model.Passenger;

@WebServlet("/auth/login")
public class AuthServlet extends HttpServlet {
    private static final String ATC_PASSWORD = "atc123"; // demo fallback only
    private PassengerDao passengerDao = new PassengerDao();
    private AtcUserDao atcUserDao = new AtcUserDao();

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String role = request.getParameter("role"); // "passenger" or "atc"
        response.setContentType("application/json");

        if ("atc".equals(role)) {
            String username = request.getParameter("username");
            String password = request.getParameter("password");
            if (username == null || username.isEmpty() || password == null || password.isEmpty()) {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                response.getWriter().write("{\"success\":false,\"error\":\"USERNAME_AND_PASSWORD_REQUIRED\"}");
                return;
            }

            boolean authenticated = false;
            AtcUser user = atcUserDao.findByUsername(username);
            if (user != null) {
                String hash = user.getPasswordHash();
                if (hash != null && hash.startsWith("$2")) {
                    authenticated = BCrypt.checkpw(password, hash);
                } else if (hash != null) {
                    authenticated = password.equals(hash);
                }
            } else {
                // Fallback for legacy demo password if DB user doesn't exist
                authenticated = ATC_PASSWORD.equals(password);
            }

            if (!authenticated) {
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.getWriter().write("{\"success\":false,\"error\":\"INVALID_CREDENTIALS\"}");
                return;
            }

            HttpSession session = request.getSession(true);
            session.setAttribute("role", "atc");
            session.setAttribute("atcUsername", username);
            response.getWriter().write("{\"success\":true,\"role\":\"atc\"}");
            return;
        }

        if ("passenger".equals(role)) {
            String email = request.getParameter("email");
            String name = request.getParameter("name");
            String phone = request.getParameter("phone");
            if (email == null || email.isEmpty()) {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                response.getWriter().write("{\"success\":false,\"error\":\"EMAIL_REQUIRED\"}");
                return;
            }
            Passenger existing = passengerDao.findByEmail(email);
            int passengerId;
            if (existing != null) {
                passengerId = existing.getId();
            } else {
                Passenger p = new Passenger(0, name == null ? email : name, email, phone);
                passengerId = passengerDao.createPassenger(p);
                if (passengerId <= 0) {
                    response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
                    response.getWriter().write("{\"success\":false,\"error\":\"CREATE_PASSENGER_FAILED\"}");
                    return;
                }
            }
            HttpSession session = request.getSession(true);
            session.setAttribute("role", "passenger");
            session.setAttribute("passengerId", passengerId);
            response.getWriter().write("{\"success\":true,\"role\":\"passenger\",\"passengerId\":" + passengerId + "}");
            return;
        }

        response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
        response.getWriter().write("{\"success\":false,\"error\":\"INVALID_ROLE\"}");
    }
}
