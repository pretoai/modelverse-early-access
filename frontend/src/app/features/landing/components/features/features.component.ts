import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="text-4xl font-bold tracking-tight text-gray-900">Why Choose Our Platform</h2>
        </div>

        <div class="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <!-- Smart Discovery -->
          <div class="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-center w-12 h-12 mb-6 bg-blue-100 rounded-lg">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Smart Discovery</h3>
            <p class="text-gray-600">Find the perfect AI model with advanced search and filtering options. Compare features, performance metrics, and use cases to make informed decisions.</p>
          </div>

          <!-- Community Reviews -->
          <div class="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-center w-12 h-12 mb-6 bg-blue-100 rounded-lg">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Community Reviews</h3>
            <p class="text-gray-600">Learn from real-world implementations and user experiences. Access detailed reviews, case studies, and implementation stories from our community.</p>
          </div>

          <!-- Verified Performance -->
          <div class="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-center w-12 h-12 mb-6 bg-blue-100 rounded-lg">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Verified Performance</h3>
            <p class="text-gray-600">Access reliable benchmarks and performance metrics. Compare model accuracy, speed, and resource requirements across different scenarios.</p>
          </div>

          <!-- Quick Testing -->
          <div class="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-center w-12 h-12 mb-6 bg-blue-100 rounded-lg">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Quick Testing</h3>
            <p class="text-gray-600">Test models in our sandbox environment before implementation. Evaluate performance with your own data and use cases in a secure environment.</p>
          </div>

          <!-- Team Collaboration -->
          <div class="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-center w-12 h-12 mb-6 bg-blue-100 rounded-lg">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Team Collaboration</h3>
            <p class="text-gray-600">Work together with your team to evaluate and implement models. Share findings, collaborate on testing, and make decisions as a team.</p>
          </div>

          <!-- Easy Integration -->
          <div class="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-center w-12 h-12 mb-6 bg-blue-100 rounded-lg">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Easy Integration</h3>
            <p class="text-gray-600">Get started quickly with comprehensive documentation and examples. Access detailed guides, code samples, and integration tutorials.</p>
          </div>
        </div>
      </div>
    </section>
  `
})
export class FeaturesComponent {}
