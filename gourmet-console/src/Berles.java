import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

public class Berles {
    public int uid;
    public int chefid;
    public LocalDate startdate;
    public LocalDate enddate;
    public double dailyRate;
    public String name;
    public String cuisine;

    public Berles(int uid, int chefid, LocalDate startdate, LocalDate enddate, double dailyRate, String name, String cuisine) {
        this.uid = uid;
        this.chefid = chefid;
        this.startdate = startdate;
        this.enddate = enddate;
        this.dailyRate = dailyRate;
        this.name = name;
        this.cuisine = cuisine;
    }

    public long getDays() {
        return ChronoUnit.DAYS.between(startdate, enddate) + 1;
    }

    public double getTotalPrice() {
        return getDays() * dailyRate;
    }
}
