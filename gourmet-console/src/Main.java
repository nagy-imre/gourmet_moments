import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<Berles> berlesek = new ArrayList<>();

        try {
            List<String> lines = Files.readAllLines(Paths.get("chef_berlesek_2025.csv"));
            if (!lines.isEmpty()) {
                lines.remove(0);
            }

            for (String line : lines) {
                String[] parts = line.split(",");

                int uid = Integer.parseInt(parts[0]);
                int chefid = Integer.parseInt(parts[1]);

                LocalDate start;
                LocalDate end;

                try {
                    start = LocalDate.parse(parts[2]);
                    end = LocalDate.parse(parts[3]);
                } catch (Exception ex) {
                    continue;
                }

                double dailyRate = Double.parseDouble(parts[4]);
                String name = parts[5];
                String cuisine = parts[6];

                berlesek.add(new Berles(uid, chefid, start, end, dailyRate, name, cuisine));
            }
        } catch (IOException e) {
            System.out.println("Hiba a fajl beolvasasakor.");
            return;
        }

        Scanner sc = new Scanner(System.in);
        System.out.print("Adjon meg egy honapot (1-12): ");
        int honap = sc.nextInt();

        double haviBevetel = berlesek.stream()
                .filter(b -> b.startdate.getYear() == 2025 || b.enddate.getYear() == 2025)
                .filter(b ->
                        b.startdate.getMonthValue() == honap ||
                        b.enddate.getMonthValue() == honap ||
                        (b.startdate.getMonthValue() < honap && b.enddate.getMonthValue() > honap)
                )
                .mapToDouble(Berles::getTotalPrice)
                .sum();

        System.out.println("A(z) " + honap + ". honap bevetele: " + (int) haviBevetel + " euro");

        double evesBevetel = berlesek.stream()
                .mapToDouble(Berles::getTotalPrice)
                .sum();

        System.out.println("A teljes 2025-os eves bevetel: " + (int) evesBevetel + " euro");

        Berles max = berlesek.stream()
                .max(Comparator.comparingDouble(Berles::getTotalPrice))
                .orElse(null);

        if (max != null) {
            System.out.println("A legdragabb berles " + max.name + " seftol volt, teljes ar: " + (int) max.getTotalPrice() + " euro");
        }

        long kulonbozoSefek = berlesek.stream()
                .map(b -> b.chefid)
                .distinct()
                .count();

        System.out.println("Osszesen " + kulonbozoSefek + " kulonbozo sefet bereltek ki.");

        Map<String, Long> gyakorisag = berlesek.stream()
                .collect(Collectors.groupingBy(b -> b.name, Collectors.counting()));

        String legtobbSef = gyakorisag.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .get().getKey();

        long legtobbDb = gyakorisag.get(legtobbSef);

        System.out.println("A legtobbszor berelt sef: " + legtobbSef + " (" + legtobbDb + " berles)");

        System.out.println("Berlesek szama konyhatipusonkent:");

        Map<String, Long> konyhaStat = berlesek.stream()
                .collect(Collectors.groupingBy(b -> b.cuisine, TreeMap::new, Collectors.counting()));

        konyhaStat.forEach((k, v) -> System.out.println(k + ": " + v + " berles"));

        double atlagNap = berlesek.stream()
                .mapToLong(Berles::getDays)
                .average()
                .orElse(0);

        System.out.printf("Atlagos berlesi idotartam: %.2f nap%n", atlagNap);
    }
}
