import { Component, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ObjectsService } from '../../shared/objects.service';

@Component({
  selector: 'app-object-create',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './object-create.html',
  styleUrl: './object-create.css'
})
export class ObjectCreate {
  name = '';
  color = '';
  price = '';
  loading = false;
  error = '';

  constructor(
    private objectsService: ObjectsService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  isValid(): boolean {
    return this.name.trim().length >= 3 && this.color.trim().length > 0 && this.price.trim().length > 0;
  }

  submit() {
    if (!this.isValid()) return;
    this.loading = true;
    const newObj = {
      name: this.name,
      data: { color: this.color, price: this.price }
    };
    this.objectsService.create(newObj).subscribe({
      next: () => { this.router.navigate(['/objects']); },
      error: (err) => { 
        this.error = 'Failed to create object.'; 
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}