import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pt-24 pb-16 min-h-screen" style="background: var(--color-cream)">
      
      <!-- Hero -->
      <div class="max-w-7xl mx-auto px-4 mb-20">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span class="section-label">About Us</span>
            <div class="divider-gold"></div>
            <h1 class="mt-4 font-heading text-4xl md:text-5xl text-charcoal-800 leading-tight">
              Redefining <span class="text-gold-500">Luxury</span> Aesthetics in Jamaica
            </h1>
            <p class="mt-6 text-charcoal-500 leading-relaxed text-lg">
              HHC LASER is Jamaica's premier destination for advanced medical aesthetics. We blend cutting-edge technology with luxurious comfort to deliver unparalleled results.
            </p>
            <p class="mt-4 text-charcoal-500 leading-relaxed">
              Founded on the belief that everyone deserves to feel confident in their own skin, our team of highly trained specialists is dedicated to providing personalized care tailored to your unique needs.
            </p>
          </div>
          <div class="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000" alt="MedSpa Interior" class="w-full h-full object-cover">
          </div>
        </div>
      </div>

      <!-- Before & After Gallery -->
      <div class="bg-charcoal-900 py-20 text-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-16">
            <span class="section-label !text-gold-400">Real Results</span>
            <div class="divider-gold mx-auto"></div>
            <h2 class="mt-4 font-heading text-3xl md:text-4xl">Before & After Gallery</h2>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="space-y-2">
              <div class="h-64 bg-charcoal-800 rounded-lg overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800" alt="Before" class="w-full h-full object-cover opacity-80">
                <div class="absolute bottom-2 left-2 bg-black/70 px-2 py-1 text-xs rounded text-white">Before</div>
              </div>
              <div class="h-64 bg-charcoal-800 rounded-lg overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800" alt="After" class="w-full h-full object-cover">
                <div class="absolute bottom-2 left-2 bg-gold-600 px-2 py-1 text-xs rounded text-white font-bold">After</div>
              </div>
              <p class="text-center text-sm text-cream-400 mt-2">Laser Hair Removal - 6 Sessions</p>
            </div>
            <div class="space-y-2">
              <div class="h-64 bg-charcoal-800 rounded-lg overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800" alt="Before" class="w-full h-full object-cover opacity-80">
                <div class="absolute bottom-2 left-2 bg-black/70 px-2 py-1 text-xs rounded text-white">Before</div>
              </div>
              <div class="h-64 bg-charcoal-800 rounded-lg overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800" alt="After" class="w-full h-full object-cover">
                <div class="absolute bottom-2 left-2 bg-gold-600 px-2 py-1 text-xs rounded text-white font-bold">After</div>
              </div>
              <p class="text-center text-sm text-cream-400 mt-2">Chemical Peel - 3 Sessions</p>
            </div>
            <div class="space-y-2">
              <div class="h-64 bg-charcoal-800 rounded-lg overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800" alt="Before" class="w-full h-full object-cover opacity-80">
                <div class="absolute bottom-2 left-2 bg-black/70 px-2 py-1 text-xs rounded text-white">Before</div>
              </div>
              <div class="h-64 bg-charcoal-800 rounded-lg overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800" alt="After" class="w-full h-full object-cover">
                <div class="absolute bottom-2 left-2 bg-gold-600 px-2 py-1 text-xs rounded text-white font-bold">After</div>
              </div>
              <p class="text-center text-sm text-cream-400 mt-2">Microneedling - 4 Sessions</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  `
})
export class AboutComponent {}
