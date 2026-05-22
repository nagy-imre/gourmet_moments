package hu.sipere.api.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

@Entity
@Table(name = "berlesek")
public class Berles {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int uid;
    private int chefId;
    private LocalDate startDate;
    private LocalDate endDate;
    private int dailyRate;
    private int baseFee;

    public int getTotalPrice() {
        if (startDate == null || endDate == null) return 0;
        long days = ChronoUnit.DAYS.between(startDate, endDate) + 1;
        return (int) (days * dailyRate) + baseFee;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public int getUid() { return uid; }
    public void setUid(int uid) { this.uid = uid; }
    public int getChefId() { return chefId; }
    public void setChefId(int chefId) { this.chefId = chefId; }
    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    public LocalDate getEndDate() { return endDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
    public int getDailyRate() { return dailyRate; }
    public void setDailyRate(int dailyRate) { this.dailyRate = dailyRate; }
    public int getBaseFee() { return baseFee; }
    public void setBaseFee(int baseFee) { this.baseFee = baseFee; }
}