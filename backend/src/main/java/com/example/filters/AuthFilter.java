package com.example.filters;

import java.io.IOException;

import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebFilter;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

@WebFilter(urlPatterns = {"/flights", "/passengers", "/bookings"})
public class AuthFilter implements Filter {
    @Override
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain) throws IOException, ServletException {
        HttpServletRequest request = (HttpServletRequest) req;
        HttpServletResponse response = (HttpServletResponse) res;
        HttpSession session = request.getSession(false);
        String role = session != null ? (String) session.getAttribute("role") : null;

        String path = request.getServletPath();
        String method = request.getMethod();

        // ATC-only actions: modify flights; view passengers by flight; bookings by flight
        if ("/flights".equals(path) && ("POST".equals(method) || "PUT".equals(method) || "DELETE".equals(method))) {
            if (!"atc".equals(role)) { response.setStatus(HttpServletResponse.SC_FORBIDDEN); return; }
        }

        if ("/passengers".equals(path) && "GET".equals(method) && request.getParameter("flightId") != null) {
            if (!"atc".equals(role)) { response.setStatus(HttpServletResponse.SC_FORBIDDEN); return; }
        }

        if ("/bookings".equals(path) && "GET".equals(method) && request.getParameter("flightId") != null) {
            if (!"atc".equals(role)) { response.setStatus(HttpServletResponse.SC_FORBIDDEN); return; }
        }

        // Passenger-only action: create booking
        if ("/bookings".equals(path) && "POST".equals(method)) {
            if (!"passenger".equals(role)) { response.setStatus(HttpServletResponse.SC_FORBIDDEN); return; }
        }

        // Passenger can only see their own bookings when using passengerId filter
        if ("/bookings".equals(path) && "GET".equals(method) && request.getParameter("passengerId") != null) {
            if ("passenger".equals(role)) {
                Object pid = session != null ? session.getAttribute("passengerId") : null;
                String requested = request.getParameter("passengerId");
                if (pid == null || !requested.equals(String.valueOf(pid))) {
                    response.setStatus(HttpServletResponse.SC_FORBIDDEN); return;
                }
            }
        }

        chain.doFilter(req, res);
    }
}
