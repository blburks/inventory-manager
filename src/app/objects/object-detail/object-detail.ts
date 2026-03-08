import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ObjectsService } from '../../shared/objects.service';
import { InventoryObject } from '../../shared/object.model';

@Component({
  selector: 'app-object-detail',
  imports: [RouterLink, CommonModule],
  templateUrl: './object-detail.html',
  styleUrl: './object-detail.css'
})
export class ObjectDetail implements OnInit {
  object: InventoryObject | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private objectsService: ObjectsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.objectsService.getOne(id).subscribe({
      next: (data) => { 
        this.object = data; 
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => { 
        this.error = 'Failed to load object.'; 
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  objectKeys(obj: object): string[] {
    return Object.keys(obj);
  }
}
