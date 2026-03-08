import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ObjectsService } from '../../shared/objects.service';

@Component({
  selector: 'app-object-edit',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './object-edit.html',
  styleUrl: './object-edit.css'
})
export class ObjectEdit implements OnInit {
  id = '';
  name = '';
  color = '';
  price = '';
  loading = true;
  saving = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private objectsService: ObjectsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id')!;
    this.objectsService.getOne(this.id).subscribe({
      next: (data) => {
        this.name = data.name;
        this.color = data.data?.['color'] || '';
        this.price = data.data?.['price'] || '';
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

  isValid(): boolean {
    return this.name.trim().length >= 3 && this.color.trim().length > 0 && this.price.trim().length > 0;
  }

  submit() {
    if (!this.isValid()) return;
    this.saving = true;
    const updated = {
      name: this.name,
      data: { color: this.color, price: this.price }
    };
    this.objectsService.update(this.id, updated).subscribe({
      next: () => { this.router.navigate(['/objects', this.id]); },
      error: () => {
        this.error = 'Failed to update object.';
        this.saving = false;
        this.cdr.detectChanges();
      }
    });
  }
}
