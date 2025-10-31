package com.example.model;

public class Booking {
    private int id;
    private int flightId;
    private int passengerId;
    private String seatClass;
    private String seatNumber;
    private String status;

    public Booking(int id, int flightId, int passengerId, String seatClass, String seatNumber, String status) {
        this.id = id;
        this.flightId = flightId;
        this.passengerId = passengerId;
        this.seatClass = seatClass;
        this.seatNumber = seatNumber;
        this.status = status;
    }

    // Getters and setters
    public int getId() { return id; }
    public int getFlightId() { return flightId; }
    public int getPassengerId() { return passengerId; }
    public String getSeatClass() { return seatClass; }
    public String getSeatNumber() { return seatNumber; }
    public String getStatus() { return status; }

    public void setId(int id) { this.id = id; }
    public void setFlightId(int flightId) { this.flightId = flightId; }
    public void setPassengerId(int passengerId) { this.passengerId = passengerId; }
    public void setSeatClass(String seatClass) { this.seatClass = seatClass; }
    public void setSeatNumber(String seatNumber) { this.seatNumber = seatNumber; }
    public void setStatus(String status) { this.status = status; }
}