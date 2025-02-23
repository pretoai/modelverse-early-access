import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="bg-[#0F172A] text-gray-300 py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <!-- Logo and Description -->
          <div class="col-span-1">
            <h2 class="text-white text-xl font-semibold mb-2">preto.ai</h2>
            <p class="text-sm text-gray-400">The community-driven marketplace for AI models</p>
          </div>

          <!-- Product Links -->
          <div class="col-span-1">
            <h3 class="text-white text-lg font-medium mb-4">Product</h3>
            <ul class="space-y-2">
              <li><a href="#features" class="hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" class="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#beta" class="hover:text-white transition-colors">Beta Program</a></li>
            </ul>
          </div>

          <!-- Resources Links -->
          <div class="col-span-1">
            <h3 class="text-white text-lg font-medium mb-4">Resources</h3>
            <ul class="space-y-2">
              <li><a href="/docs" class="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="/api" class="hover:text-white transition-colors">API</a></li>
              <li><a href="/community" class="hover:text-white transition-colors">Community</a></li>
            </ul>
          </div>

          <!-- Company Links -->
          <div class="col-span-1">
            <h3 class="text-white text-lg font-medium mb-4">Company</h3>
            <ul class="space-y-2">
              <li><a href="/about" class="hover:text-white transition-colors">About</a></li>
              <li><a href="/blog" class="hover:text-white transition-colors">Blog</a></li>
              <li><a href="/contact" class="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="mt-12 pt-8 border-t border-gray-800">
          <div class="flex flex-col md:flex-row justify-between items-center">
            <p class="text-sm text-gray-400">&copy; 2025 preto.ai. All rights reserved.</p>
            <div class="flex space-x-6 mt-4 md:mt-0">
              <a href="/privacy" class="text-sm text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" class="text-sm text-gray-400 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
