import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChefsService } from '../../services/chefs';

@Component({
  selector: 'app-chefs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chefs.html',
  styleUrls: ['./chefs.css']
})
export class ChefsComponent implements OnInit {

  chefs: any[] = [];
  searchText = '';

  constructor(private chefsService: ChefsService) {}

  ngOnInit(): void {
    this.chefsService.getChefs().subscribe(data => {
      this.chefs = Object.values(data);
    });
  }

  filteredChefs() {
    return this.chefs.filter(c =>
      c.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      c.cuisine.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}
