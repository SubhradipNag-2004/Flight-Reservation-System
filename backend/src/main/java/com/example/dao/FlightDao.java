package com.example.dao;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import com.example.model.Flight;

public class FlightDao {
    private String jdbcURL = "jdbc:mysql://localhost:3306/flight_scheduling";
    private String jdbcUsername = "root";
    private String jdbcPassword = "SU2004Nag";

    public FlightDao() {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
        } catch (ClassNotFoundException e) {
            e.printStackTrace();
        }
    }

    public List<Flight> searchFlights(String origin, String destination, String departureTime) {
        List<Flight> flights = new ArrayList<>();
        String sql = "SELECT * FROM flights WHERE origin=? AND destination=? AND DATE(departure_time)=?";
        try (Connection connection = DriverManager.getConnection(jdbcURL, jdbcUsername, jdbcPassword);
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, origin);
            statement.setString(2, destination);
            statement.setString(3, departureTime); // should be in 'YYYY-MM-DD' format
            ResultSet rs = statement.executeQuery();
            while (rs.next()) {
                Flight flight = new Flight(
                    rs.getInt("id"),
                    rs.getString("flight_number"),
                    rs.getString("origin"),
                    rs.getString("destination"),
                    rs.getTimestamp("departure_time").toString(),
                    rs.getTimestamp("arrival_time").toString(),
                    rs.getString("status")
                );
                flights.add(flight);
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return flights;
    }

    // Return all flights (used by frontend when no filters provided)
    public List<Flight> getAllFlights() {
        List<Flight> flights = new ArrayList<>();
        String sql = "SELECT * FROM flights";
        try (Connection connection = DriverManager.getConnection(jdbcURL, jdbcUsername, jdbcPassword);
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet rs = statement.executeQuery()) {
            while (rs.next()) {
                Flight flight = new Flight(
                    rs.getInt("id"),
                    rs.getString("flight_number"),
                    rs.getString("origin"),
                    rs.getString("destination"),
                    rs.getTimestamp("departure_time").toString(),
                    rs.getTimestamp("arrival_time").toString(),
                    rs.getString("status")
                );
                flights.add(flight);
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return flights;
    }

    public boolean createFlight(Flight flight) {
        String sql = "INSERT INTO flights (flight_number, origin, destination, departure_time, arrival_time, status) VALUES (?, ?, ?, ?, ?, ?)";
        try (Connection connection = DriverManager.getConnection(jdbcURL, jdbcUsername, jdbcPassword);
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, flight.getFlightNumber());
            statement.setString(2, flight.getOrigin());
            statement.setString(3, flight.getDestination());
            statement.setString(4, flight.getDepartureTime());
            statement.setString(5, flight.getArrivalTime());
            statement.setString(6, flight.getStatus());
            int rows = statement.executeUpdate();
            return rows > 0;
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return false;
    }

    public boolean updateFlight(Flight flight) {
        String sql = "UPDATE flights SET flight_number=?, origin=?, destination=?, departure_time=?, arrival_time=?, status=? WHERE id=?";
        try (Connection connection = DriverManager.getConnection(jdbcURL, jdbcUsername, jdbcPassword);
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, flight.getFlightNumber());
            statement.setString(2, flight.getOrigin());
            statement.setString(3, flight.getDestination());
            statement.setString(4, flight.getDepartureTime());
            statement.setString(5, flight.getArrivalTime());
            statement.setString(6, flight.getStatus());
            statement.setInt(7, flight.getId());
            int rows = statement.executeUpdate();
            return rows > 0;
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return false;
    }

    public boolean deleteFlight(int id) {
        String sql = "DELETE FROM flights WHERE id=?";
        try (Connection connection = DriverManager.getConnection(jdbcURL, jdbcUsername, jdbcPassword);
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, id);
            int rows = statement.executeUpdate();
            return rows > 0;
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return false;
    }

    public Flight getFlightById(int id) {
        String sql = "SELECT * FROM flights WHERE id=?";
        try (Connection connection = DriverManager.getConnection(jdbcURL, jdbcUsername, jdbcPassword);
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, id);
            try (ResultSet rs = statement.executeQuery()) {
                if (rs.next()) {
                    return new Flight(
                        rs.getInt("id"),
                        rs.getString("flight_number"),
                        rs.getString("origin"),
                        rs.getString("destination"),
                        rs.getTimestamp("departure_time").toString(),
                        rs.getTimestamp("arrival_time").toString(),
                        rs.getString("status")
                    );
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }
}