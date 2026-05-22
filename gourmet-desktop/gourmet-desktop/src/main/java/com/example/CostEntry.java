package com.example;

public class CostEntry {
    private int id;
    private String chefName;
    private String date;
    private String category;
    private double amount;
    private String note;

    public CostEntry(int id, String chefName, String date, String category, double amount, String note) {
        this.id = id;
        this.chefName = chefName;
        this.date = date;
        this.category = category;
        this.amount = amount;
        this.note = note;
    }

    public int getId() { return id; }
    public String getChefName() { return chefName; }
    public String getDate() { return date; }
    public String getCategory() { return category; }
    public double getAmount() { return amount; }
    public String getNote() { return note; }
}
