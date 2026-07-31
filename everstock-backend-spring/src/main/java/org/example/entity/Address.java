package org.example.entity;

import jakarta.persistence.Embeddable;

@Embeddable
public class Address {

    private String street;
    private String building;
    private String apartment;
    private String city;

    protected Address() {
    }

    public Address(String street, String building, String apartment, String city) {
        this.street = street;
        this.building = building;
        this.apartment = apartment;
        this.city = city;
    }

    public String getStreet() {
        return street;
    }

    public String getBuilding() {
        return building;
    }

    public String getApartment() {
        return apartment;
    }

    public String getCity() {
        return city;
    }
}