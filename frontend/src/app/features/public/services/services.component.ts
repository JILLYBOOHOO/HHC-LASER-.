import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '../../../core/services/api.service';
import { Service, ServiceCategory } from '../../../core/models/models';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule],
  template: `
    <div class="bg-charcoal-900 min-h-screen pt-24 pb-20">
      <div class="container-luxury px-4">
        
        <!-- Header -->
        <div class="text-center mb-16">
          <span class="text-gold-500 tracking-[0.2em] text-sm uppercase mb-4 block">Our Treatments</span>
          <h1 class="text-white font-heading text-4xl md:text-5xl lg:text-6xl mb-6">
            Luxury Medical Aesthetics
          </h1>
          <p class="text-cream-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Discover our comprehensive range of premium treatments tailored to enhance your natural beauty and well-being.
          </p>
        </div>

        <!-- Filter Categories -->
        <div class="flex flex-wrap justify-center gap-3 mb-12">
          <button (click)="selectCategory(null)"
                  class="px-6 py-2.5 rounded-full text-sm transition-all duration-300"
                  [ngClass]="!selectedCategoryId() ? 'bg-gold-500 text-white' : 'bg-white/5 text-cream-300 hover:bg-white/10'">
            All Treatments
          </button>
          
          @for (cat of categories(); track cat.id) {
            <button (click)="selectCategory(cat.id)"
                    class="px-6 py-2.5 rounded-full text-sm transition-all duration-300"
                    [ngClass]="selectedCategoryId() === cat.id ? 'bg-gold-500 text-white' : 'bg-white/5 text-cream-300 hover:bg-white/10'">
              {{ cat.name }}
            </button>
          }
        </div>

        <!-- Counter -->
        <div class="text-center text-cream-500 text-sm mb-12">
          Showing {{ filteredServices().length }} of {{ services().length }} Treatments
        </div>

        <!-- Services Grid -->
        @if (loading()) {
          <div class="flex justify-center py-20">
            <div class="w-12 h-12 border-4 border-gold-500/20 border-t-gold-500 rounded-full animate-spin"></div>
          </div>
        } @else {
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            @for (service of filteredServices(); track service.id) {
              
              <!-- Glassmorphism Card -->
              <div class="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-gold-500/50 transition-all duration-500 flex flex-col h-full">
                
                <!-- Image -->
                <div class="aspect-[4/3] w-full overflow-hidden relative bg-charcoal-800">
                  <img [src]="service.thumbnail_url || 'https://source.unsplash.com/800x600/?spa'" 
                       [alt]="service.name"
                       class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                       (error)="handleImageError($event)">
                  <div class="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 to-transparent"></div>
                  
                  <!-- Badges -->
                  <div class="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span class="bg-charcoal-900/80 backdrop-blur text-gold-400 text-xs px-3 py-1.5 rounded-full border border-white/10">
                      {{ service.category_name }}
                    </span>
                  </div>
                </div>

                <!-- Content -->
                <div class="p-6 flex flex-col flex-1">
                  <h3 class="text-white font-heading text-2xl mb-3 group-hover:text-gold-400 transition-colors">
                    {{ service.name }}
                  </h3>
                  
                  <p class="text-cream-400 text-sm leading-relaxed mb-6 flex-1">
                    {{ service.short_description || service.description }}
                  </p>
                  
                  <!-- Footer Details -->
                  <div class="flex items-center justify-between pt-4 border-t border-white/10 mb-6">
                    <div class="flex flex-col">
                      <span class="text-xs text-cream-500 mb-1">Price</span>
                      <span class="text-white font-medium">J$ {{ service.price_jmd | number:'1.2-2' }}</span>
                    </div>
                    <div class="flex flex-col text-right">
                      <span class="text-xs text-cream-500 mb-1">Duration</span>
                      <span class="text-white font-medium flex items-center justify-end gap-1">
                        <mat-icon class="!text-sm !w-3.5 !h-3.5 text-gold-500">schedule</mat-icon>
                        {{ service.duration_minutes }} mins
                      </span>
                    </div>
                  </div>

                  <!-- Book Button -->
                  <button (click)="bookNow(service)" 
                          class="w-full py-3.5 rounded-xl bg-gold-500 text-white font-medium hover:bg-gold-400 transition-colors flex items-center justify-center gap-2">
                    Book Now <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">arrow_forward</mat-icon>
                  </button>
                </div>
              </div>
              
            }
          </div>
          
          @if (filteredServices().length === 0) {
            <div class="text-center py-20 text-cream-500">
              <mat-icon class="!text-5xl mb-4 text-white/20">search_off</mat-icon>
              <p>No treatments found in this category.</p>
            </div>
          }
        }
      </div>
    </div>
  `
})
export class ServicesComponent implements OnInit {
  private api = inject(ApiService);
  private router = inject(Router);

  services = signal<Service[]>([]);
  categories = signal<ServiceCategory[]>([]);
  selectedCategoryId = signal<number | null>(null);
  loading = signal<boolean>(true);

  filteredServices = computed(() => {
    const catId = this.selectedCategoryId();
    if (!catId) return this.services();
    return this.services().filter(s => s.category_id === catId);
  });

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading.set(true);
    
    // Load categories
    this.api.getServiceCategories().subscribe({
      next: (res) => {
        if (res.success && res.data) this.categories.set(res.data);
      }
    });

    // Load services
    this.api.getServices().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.services.set(res.data);
        }
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  selectCategory(id: number | null) {
    this.selectedCategoryId.set(id);
  }

  handleImageError(event: any) {
    event.target.src = 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
  }

  bookNow(service: Service) {
    this.router.navigate(['/booking'], { queryParams: { service: service.id } });
  }
}
