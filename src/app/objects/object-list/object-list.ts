import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ObjectsService } from '../../shared/objects.service';
import { InventoryObject } from '../../shared/object.model';

@Component({
  selector: 'app-object-list',
  imports: [RouterLink, CommonModule],
  templateUrl: './object-list.html',
  styleUrl: './object-list.css'
})
export class ObjectList implements OnInit {
  objects: InventoryObject[] = [];
  loading = true;
  error = '';

  constructor(
    private objectsService: ObjectsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
       this.objectsService.getAll().subscribe({
      next: (data) => { 
        this.objects = data; 
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => { 
        this.error = 'Failed to load objects: ' + err.message; 
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  delete(id: string) {
    if (confirm('Are you sure you want to delete this item?')) {
      this.objectsService.delete(id).subscribe({
        next: () => { this.objects = this.objects.filter(o => o.id !== id); },
        error: (err) => { this.error = 'Failed to delete object.'; }
      });
    }
  }
} 