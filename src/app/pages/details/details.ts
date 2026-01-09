import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EntitiesService, Entity } from '../../services/entities.service';

@Component({
  selector: 'app-details',
  imports: [RouterLink, CommonModule],
  templateUrl: './details.html',
  styleUrl: './details.scss'
})
export class DetailsComponent implements OnInit {
  entities = signal<Entity[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  constructor(private entitiesService: EntitiesService) {}

  ngOnInit(): void {
    this.loadEntities();
  }

  loadEntities(): void {
    this.loading.set(true);
    this.error.set(null);
    
    this.entitiesService.getEntities().subscribe({
      next: (response) => {
        this.entities.set(response.data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading entities:', err);
        this.error.set('Failed to load entities. Please make sure the API is running at http://localhost:5000');
        this.loading.set(false);
      }
    });
  }
}

