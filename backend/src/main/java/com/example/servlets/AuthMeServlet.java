package com.example.servlets;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

@WebServlet("/auth/me")
public class AuthMeServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        HttpSession session = request.getSession(false);
        response.setContentType("application/json");
        if (session == null) { response.getWriter().write("{\"authenticated\":false}"); return; }
        Object role = session.getAttribute("role");
        Object passengerId = session.getAttribute("passengerId");
        boolean authenticated = role != null;
        response.getWriter().write("{\"authenticated\":" + authenticated + ",\"role\":\"" + (role == null ? "" : role.toString()) + "\",\"passengerId\":" + (passengerId == null ? -1 : (int) passengerId) + "}");
    }
}
