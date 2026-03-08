import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InventoryObject } from './object.model';

@Injectable({ providedIn: 'root' })
export class ObjectsService {
  private apiUrl = 'https://api.restful-api.dev/objects';
  
  constructor(private http: HttpClient) {}

  getAll(): Observable<InventoryObject[]> {
    return this.http.get<InventoryObject[]>(this.apiUrl);
  }

  getOne(id: string): Observable<InventoryObject> {
    return this.http.get<InventoryObject>(`${this.apiUrl}/${id}`);
  }

  create(obj: InventoryObject): Observable<InventoryObject> {
    return this.http.post<InventoryObject>(this.apiUrl, obj);
  }

  update(id: string, obj: InventoryObject): Observable<InventoryObject> {
    return this.http.put<InventoryObject>(`${this.apiUrl}/${id}`, obj)
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}