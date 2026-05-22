package com.example;

import javafx.collections.FXCollections;
import javafx.collections.ObservableList;
import javafx.fxml.FXML;
import javafx.scene.control.*;
import javafx.scene.control.cell.PropertyValueFactory;

import java.io.BufferedWriter;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.List;

public class CostController {

    @FXML private TableView<CostEntry> tableView;
    @FXML private TableColumn<CostEntry, Integer> colId;
    @FXML private TableColumn<CostEntry, String> colChef;
    @FXML private TableColumn<CostEntry, String> colDate;
    @FXML private TableColumn<CostEntry, String> colCategory;
    @FXML private TableColumn<CostEntry, Double> colAmount;
    @FXML private TableColumn<CostEntry, String> colNote;

    @FXML private TextField chefNameField;
    @FXML private TextField dateField;
    @FXML private ComboBox<String> categoryBox;
    @FXML private TextField amountField;
    @FXML private TextField noteField;
    @FXML private Button addButton;

    private ObservableList<CostEntry> entries = FXCollections.observableArrayList();
    private String fileName = "chef_koltsegek_2025.csv";

    @FXML
    public void initialize() {
        colId.setCellValueFactory(new PropertyValueFactory<>("id"));
        colChef.setCellValueFactory(new PropertyValueFactory<>("chefName"));
        colDate.setCellValueFactory(new PropertyValueFactory<>("date"));
        colCategory.setCellValueFactory(new PropertyValueFactory<>("category"));
        colAmount.setCellValueFactory(new PropertyValueFactory<>("amount"));
        colNote.setCellValueFactory(new PropertyValueFactory<>("note"));

        tableView.setItems(entries);

        categoryBox.getItems().addAll("Travel", "Ingredients", "Accommodation", "Equipment", "Other");

        loadData();

        addButton.setOnAction(e -> addEntry());
    }

    private void loadData() {
        try {
            List<String> lines = Files.readAllLines(Paths.get(fileName), StandardCharsets.UTF_8);
            lines.remove(0);
            for (String line : lines) {
                String[] p = line.split(";");
                int id = Integer.parseInt(p[0]);
                String chef = p[1];
                String date = p[2];
                String cat = p[3];
                double amount = Double.parseDouble(p[4]);
                String note = p.length > 5 ? p[5] : "";
                entries.add(new CostEntry(id, chef, date, cat, amount, note));
            }
        } catch (Exception ex) {
            System.out.println("Hiba a fajl beolvasasakor.");
        }
    }

    private int nextId() {
        int max = 0;
        for (CostEntry e : entries) {
            if (e.getId() > max) max = e.getId();
        }
        return max + 1;
    }

    private void addEntry() {
        String chef = chefNameField.getText().trim();
        String date = dateField.getText().trim();
        String cat = categoryBox.getValue();
        String amountText = amountField.getText().trim();
        String note = noteField.getText().trim();

        if (chef.isEmpty() || date.isEmpty() || amountText.isEmpty()) {
            return;
        }

        double amount;
        try {
            amount = Double.parseDouble(amountText);
        } catch (Exception ex) {
            return;
        }

        int id = nextId();
        CostEntry entry = new CostEntry(id, chef, date, cat, amount, note);
        entries.add(entry);
        saveData();

        chefNameField.clear();
        dateField.clear();
        amountField.clear();
        noteField.clear();
    }

    private void saveData() {
        try (BufferedWriter bw = Files.newBufferedWriter(Paths.get(fileName), StandardCharsets.UTF_8)) {
            bw.write("id;chefname;datum;kategoria;osszeg;megjegyzes");
            bw.newLine();
            for (CostEntry e : entries) {
                bw.write(e.getId() + ";" +
                        e.getChefName() + ";" +
                        e.getDate() + ";" +
                        e.getCategory() + ";" +
                        e.getAmount() + ";" +
                        e.getNote());
                bw.newLine();
            }
        } catch (Exception ex) {
            System.out.println("Hiba a fajl irasakor.");
        }
    }
}
