import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EntityMetadata {
  [key: string]: any;
}

export interface Entity {
  id: number;
  name: string;
  description: string;
  type: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  tags: string[];
  metadata: EntityMetadata;
}

export interface EntitiesResponse {
  success: boolean;
  count: number;
  data: Entity[];
  timestamp: string;
}

export interface EntityResponse {
  success: boolean;
  data: Entity;
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})
export class EntitiesService {
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) { }

  getEntities(): Observable<EntitiesResponse> {
    return this.http.get<EntitiesResponse>(`${this.apiUrl}/entities`);
  }

  getEntityById(id: number): Observable<EntityResponse> {
    return this.http.get<EntityResponse>(`${this.apiUrl}/entities/${id}`);
  }

  testApi(): Observable<any> {
    return this.http.get(`${this.apiUrl}/test`);
  }
}

