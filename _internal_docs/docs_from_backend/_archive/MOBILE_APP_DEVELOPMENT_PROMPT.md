# Darbna Mobile App Development - Complete Project Prompt

## 📱 Project Overview

**Project Name**: Darbna Mobile Application  
**Platform**: Cross-platform (iOS & Android)  
**Framework**: Ionic with Angular (recommended)  
**Backend**: Laravel API (existing)  
**Target Audience**: People with disabilities seeking accessible content  
**Languages**: Arabic (RTL) & English (LTR)  

---

## 🎯 Project Objectives

Develop a fully accessible mobile application that provides seamless access to educational and informational content for people with disabilities. The app must integrate with the existing Laravel backend API and maintain the highest accessibility standards.

### Key Goals
- **Accessibility First**: WCAG 2.1 AA compliance
- **Inclusive Design**: Support for various disability types
- **Seamless Integration**: Full API integration with existing backend
- **Multi-language Support**: Arabic (RTL) and English (LTR)
- **Offline Capabilities**: Content caching and offline viewing
- **Performance**: Fast loading and smooth user experience

---

## 🏗️ Technical Architecture

### Frontend Framework: Ionic with Angular

#### Core Dependencies
```json
// package.json dependencies
{
  "@angular/animations": "^17.0.0",
  "@angular/common": "^17.0.0",
  "@angular/core": "^17.0.0",
  "@angular/forms": "^17.0.0",
  "@angular/platform-browser": "^17.0.0",
  "@angular/platform-browser-dynamic": "^17.0.0",
  "@angular/router": "^17.0.0",
  "@ionic/angular": "^7.5.0",
  "@ionic/storage-angular": "^4.0.0",
  "@capacitor/core": "^5.5.0",
  "@capacitor/haptics": "^5.0.0",
  "@capacitor/keyboard": "^5.0.0",
  "@capacitor/status-bar": "^5.0.0",
  "@capacitor/app": "^5.0.0",
  "@capacitor/splash-screen": "^5.0.0",
  "@capacitor/network": "^5.0.0",
  "@capacitor/device": "^5.0.0",
  "@capacitor/filesystem": "^5.0.0",
  "@capacitor/text-to-speech": "^5.0.0",
  "@capacitor-community/media": "^5.0.0",
  "@ngx-translate/core": "^15.0.0",
  "@ngx-translate/http-loader": "^8.0.0",
  "rxjs": "~7.8.0",
  "tslib": "^2.3.0",
  "zone.js": "~0.14.0",
  "ionicons": "^7.0.0"
}
```

#### Development Dependencies
```json
{
  "@angular-devkit/build-angular": "^17.0.0",
  "@angular/cli": "^17.0.0",
  "@angular/compiler": "^17.0.0",
  "@angular/compiler-cli": "^17.0.0",
  "@capacitor/cli": "^5.5.0",
  "@ionic/angular-toolkit": "^9.0.0",
  "@types/jasmine": "~5.1.0",
  "@types/node": "^18.18.0",
  "jasmine-core": "~5.1.0",
  "karma": "~6.4.0",
  "karma-chrome-launcher": "~3.2.0",
  "karma-coverage": "~2.2.0",
  "karma-jasmine": "~5.1.0",
  "karma-jasmine-html-reporter": "~2.1.0",
  "typescript": "~5.2.0"
}
```

### State Management
- **Angular Services**: Injectable services with RxJS
- **State Management**: NgRx (for complex state) or simple Angular services
- **Data Flow**: Observables and Subjects for reactive programming

### API Integration
- **Base URL**: `https://darbna.takiscode.com/api`
- **Authentication**: Laravel Sanctum tokens
- **HTTP Client**: Angular HttpClient
- **Caching**: Angular HTTP Interceptors with Ionic Storage
- **Offline Support**: Capacitor Network API with local storage

---

## 🔌 API Integration Specifications

### Authentication Flow

```typescript
// auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
  phoneNumber: string;
  nationality: string;
  gender: string;
  disabilityType: string;
  country: string;
  city: string;
  employmentStatus: string;
  educationLevel: string;
  consentGiven: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://darbna.takiscode.com/api';
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(
    private http: HttpClient,
    private storage: Storage
  ) {
    this.initStorage();
  }

  async initStorage() {
    await this.storage.create();
    const token = await this.storage.get('auth_token');
    this.isAuthenticatedSubject.next(!!token);
  }

  login(credentials: LoginCredentials): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, {
      email: credentials.email,
      password: credentials.password
    }).pipe(
      tap(async (response: any) => {
        await this.storage.set('auth_token', response.data.token);
        this.isAuthenticatedSubject.next(true);
      })
    );
  }

  register(userData: RegisterData): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      password_confirmation: userData.passwordConfirmation,
      phone_number: userData.phoneNumber,
      nationality: userData.nationality,
      gender: userData.gender,
      disability_type: userData.disabilityType,
      country: userData.country,
      city: userData.city,
      employment_status: userData.employmentStatus,
      education_level: userData.educationLevel,
      consent_given: userData.consentGiven
    });
  }

  async logout(): Promise<void> {
    await this.storage.remove('auth_token');
    this.isAuthenticatedSubject.next(false);
  }

  async getToken(): Promise<string | null> {
    return await this.storage.get('auth_token');
  }
}
```

### Content Management

```typescript
// content.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ContentParams {
  page?: number;
  perPage?: number;
  categoryId?: number;
  search?: string;
  contentType?: string;
  isFeatured?: boolean;
  language?: string;
}

export interface Content {
  id: number;
  title: string;
  description: string;
  content_type: string;
  thumbnail_url: string;
  category: {
    id: number;
    name: string;
  };
  stats: {
    views_count: number;
    downloads_count: number;
    ratings_count: number;
    average_rating: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private apiUrl = 'https://darbna.takiscode.com/api';

  constructor(private http: HttpClient) {}

  fetchContents(params: ContentParams): Observable<any> {
    let httpParams = new HttpParams()
      .set('page', (params.page || 1).toString())
      .set('per_page', (params.perPage || 15).toString())
      .set('lang', params.language || 'en');

    if (params.categoryId) {
      httpParams = httpParams.set('category_id', params.categoryId.toString());
    }
    if (params.search) {
      httpParams = httpParams.set('search', params.search);
    }
    if (params.contentType) {
      httpParams = httpParams.set('content_type', params.contentType);
    }
    if (params.isFeatured !== undefined) {
      httpParams = httpParams.set('is_featured', params.isFeatured.toString());
    }

    return this.http.get(`${this.apiUrl}/contents`, { params: httpParams });
  }

  getContent(contentId: number, language: string = 'en'): Observable<any> {
    const params = new HttpParams().set('lang', language);
    return this.http.get(`${this.apiUrl}/contents/${contentId}`, { params });
  }

  recordView(contentId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/contents/${contentId}/view`, {});
  }

  recordDownload(contentId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/contents/${contentId}/download`, {});
  }

  rateContent(contentId: number, rating: number, review?: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/contents/${contentId}/rate`, {
      rating,
      review
    });
  }
}
```

### User Favorites

```typescript
// favorites.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private apiUrl = 'https://darbna.takiscode.com/api';
  private favoritesSubject = new BehaviorSubject<number[]>([]);
  public favorites$ = this.favoritesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getFavorites(): Observable<any> {
    return this.http.get(`${this.apiUrl}/user/favorites`).pipe(
      tap((response: any) => {
        const favoriteIds = response.data.map((item: any) => item.content_id);
        this.favoritesSubject.next(favoriteIds);
      })
    );
  }

  addToFavorites(contentId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/user/favorites/${contentId}`, {}).pipe(
      tap(() => {
        const currentFavorites = this.favoritesSubject.value;
        if (!currentFavorites.includes(contentId)) {
          this.favoritesSubject.next([...currentFavorites, contentId]);
        }
      })
    );
  }

  removeFromFavorites(contentId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/user/favorites/${contentId}`).pipe(
      tap(() => {
        const currentFavorites = this.favoritesSubject.value;
        const updatedFavorites = currentFavorites.filter(id => id !== contentId);
        this.favoritesSubject.next(updatedFavorites);
      })
    );
  }

  isFavorite(contentId: number): boolean {
    return this.favoritesSubject.value.includes(contentId);
  }
}
```

---

## 📱 App Structure & Navigation

### App Structure

```
src/
├── app/
│   ├── auth/
│   │   ├── login/
│   │   ├── register/
│   │   ├── forgot-password/
│   │   └── onboarding/
│   ├── tabs/
│   │   ├── home/
│   │   ├── categories/
│   │   ├── search/
│   │   ├── favorites/
│   │   └── profile/
│   ├── content/
│   │   ├── content-list/
│   │   ├── content-detail/
│   │   ├── content-viewer/
│   │   └── content-player/
│   ├── profile/
│   │   ├── edit-profile/
│   │   ├── settings/
│   │   └── accessibility-settings/
│   ├── shared/
│   │   ├── components/
│   │   ├── services/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── models/
│   └── core/
│       ├── loading/
│       ├── error/
│       └── offline/
├── assets/
│   ├── i18n/
│   ├── images/
│   └── sounds/
└── theme/
    ├── variables.scss
    └── accessibility.scss
```

### Navigation Structure

```typescript
// app-routing.module.ts
import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './shared/guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/tabs/home',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthPageModule)
  },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'content',
    loadChildren: () => import('./content/content.module').then(m => m.ContentPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'profile',
    loadChildren: () => import('./profile/profile.module').then(m => m.ProfilePageModule),
    canActivate: [AuthGuard]
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}

// tabs.page.html
<ion-tabs>
  <ion-tab-bar slot="bottom">
    <ion-tab-button tab="home" [attr.aria-label]="'accessibility.homeTab' | translate">
      <ion-icon name="home"></ion-icon>
      <ion-label>{{ 'navigation.home' | translate }}</ion-label>
    </ion-tab-button>
    
    <ion-tab-button tab="categories" [attr.aria-label]="'accessibility.categoriesTab' | translate">
      <ion-icon name="grid"></ion-icon>
      <ion-label>{{ 'navigation.categories' | translate }}</ion-label>
    </ion-tab-button>
    
    <ion-tab-button tab="search" [attr.aria-label]="'accessibility.searchTab' | translate">
      <ion-icon name="search"></ion-icon>
      <ion-label>{{ 'navigation.search' | translate }}</ion-label>
    </ion-tab-button>
    
    <ion-tab-button tab="favorites" [attr.aria-label]="'accessibility.favoritesTab' | translate">
      <ion-icon name="heart"></ion-icon>
      <ion-label>{{ 'navigation.favorites' | translate }}</ion-label>
    </ion-tab-button>
    
    <ion-tab-button tab="profile" [attr.aria-label]="'accessibility.profileTab' | translate">
      <ion-icon name="person"></ion-icon>
      <ion-label>{{ 'navigation.profile' | translate }}</ion-label>
    </ion-tab-button>
  </ion-tab-bar>
</ion-tabs>

// tabs-routing.module.ts
const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadChildren: () => import('../home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'categories',
        loadChildren: () => import('../categories/categories.module').then(m => m.CategoriesPageModule)
      },
      {
        path: 'search',
        loadChildren: () => import('../search/search.module').then(m => m.SearchPageModule)
      },
      {
        path: 'favorites',
        loadChildren: () => import('../favorites/favorites.module').then(m => m.FavoritesPageModule)
      },
      {
        path: 'profile',
        loadChildren: () => import('../profile/profile.module').then(m => m.ProfilePageModule)
      }
    ]
  }
];
```
```

---

## ♿ Accessibility Implementation

### WCAG 2.1 AA Compliance Requirements

#### 1. Screen Reader Support

```typescript
// content-card.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Content } from '../models/content.interface';

@Component({
  selector: 'app-content-card',
  template: `
    <ion-card 
      button="true"
      (click)="onCardClick()"
      [attr.aria-label]="getAccessibilityLabel()"
      [attr.aria-describedby]="'content-description-' + content.id"
      role="button"
      tabindex="0"
    >
      <img 
        [src]="content.thumbnail_url" 
        [alt]="'Thumbnail for ' + content.title"
        class="card-thumbnail"
      />
      <ion-card-content>
        <ion-card-title 
          [id]="'content-title-' + content.id"
          role="heading"
          aria-level="3"
        >
          {{ content.title }}
        </ion-card-title>
        <ion-card-subtitle 
          [id]="'content-description-' + content.id"
          class="ion-text-wrap"
        >
          {{ content.description }}
        </ion-card-subtitle>
        <div class="metadata" role="group" [attr.aria-label]="'Content metadata'">
          <ion-chip color="primary" outline="true">
            <ion-label>{{ content.category.name }}</ion-label>
          </ion-chip>
          <ion-note>
            {{ content.stats.views_count }} {{ 'content.views' | translate }}
          </ion-note>
        </div>
      </ion-card-content>
    </ion-card>
  `,
  styleUrls: ['./content-card.component.scss']
})
export class ContentCardComponent {
  @Input() content!: Content;
  @Output() cardClick = new EventEmitter<Content>();

  onCardClick() {
    this.cardClick.emit(this.content);
  }

  getAccessibilityLabel(): string {
    return `${this.content.title}. ${this.content.description}. ${this.content.content_type} content. Double tap to open content details.`;
  }
}
```

#### 2. Text-to-Speech Integration

```typescript
// text-to-speech.service.ts
import { Injectable } from '@angular/core';
import { TextToSpeech } from '@capacitor/text-to-speech';
import { BehaviorSubject } from 'rxjs';

export interface TTSOptions {
  text: string;
  language?: string;
  rate?: number;
  pitch?: number;
  volume?: number;
}

@Injectable({
  providedIn: 'root'
})
export class TextToSpeechService {
  private isSpeakingSubject = new BehaviorSubject<boolean>(false);
  public isSpeaking$ = this.isSpeakingSubject.asObservable();

  private defaultOptions = {
    rate: 0.75,
    pitch: 1.0,
    volume: 1.0,
    language: 'en-US'
  };

  constructor() {
    this.initializeTts();
  }

  private async initializeTts() {
    try {
      // Check if TTS is supported
      const isSupported = await TextToSpeech.isLanguageSupported({
        lang: this.defaultOptions.language
      });
      console.log('TTS Support:', isSupported);
    } catch (error) {
      console.error('TTS Initialization Error:', error);
    }
  }

  async speak(options: TTSOptions): Promise<void> {
    try {
      // Stop any current speech
      await this.stop();
      
      const ttsLanguage = options.language === 'ar' ? 'ar-SA' : 'en-US';
      
      this.isSpeakingSubject.next(true);
      
      await TextToSpeech.speak({
        text: options.text,
        lang: ttsLanguage,
        rate: options.rate || this.defaultOptions.rate,
        pitch: options.pitch || this.defaultOptions.pitch,
        volume: options.volume || this.defaultOptions.volume,
        category: 'ambient'
      });
      
      this.isSpeakingSubject.next(false);
    } catch (error) {
      console.error('TTS Speak Error:', error);
      this.isSpeakingSubject.next(false);
    }
  }

  async stop(): Promise<void> {
    try {
      await TextToSpeech.stop();
      this.isSpeakingSubject.next(false);
    } catch (error) {
      console.error('TTS Stop Error:', error);
    }
  }

  async getSupportedLanguages(): Promise<string[]> {
    try {
      const result = await TextToSpeech.getSupportedLanguages();
      return result.languages;
    } catch (error) {
      console.error('TTS Languages Error:', error);
      return [];
    }
  }
}

// content-viewer.component.ts
import { Component, Input } from '@angular/core';
import { TextToSpeechService } from '../services/text-to-speech.service';
import { Content } from '../models/content.interface';

@Component({
  selector: 'app-content-viewer',
  template: `
    <ion-content>
      <ion-fab vertical="bottom" horizontal="end" slot="fixed">
        <ion-fab-button 
          (click)="toggleAudio()"
          [attr.aria-label]="(isSpeaking$ | async) ? ('accessibility.stopAudio' | translate) : ('accessibility.playAudio' | translate)"
          [color]="(isSpeaking$ | async) ? 'danger' : 'primary'"
        >
          <ion-icon [name]="(isSpeaking$ | async) ? 'stop' : 'volume-high'"></ion-icon>
        </ion-fab-button>
      </ion-fab>
      
      <!-- Content display here -->
    </ion-content>
  `
})
export class ContentViewerComponent {
  @Input() content!: Content;
  
  isSpeaking$ = this.ttsService.isSpeaking$;

  constructor(private ttsService: TextToSpeechService) {}

  async toggleAudio() {
    const isSpeaking = await this.ttsService.isSpeaking$.pipe(take(1)).toPromise();
    
    if (isSpeaking) {
      await this.ttsService.stop();
    } else {
      const textToRead = `${this.content.title}. ${this.content.description}. ${this.content.content_text}`;
      await this.ttsService.speak({
        text: textToRead,
        language: this.content.language
      });
    }
  }
}
```

#### 3. High Contrast & Font Scaling

```typescript
// accessibility.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Storage } from '@ionic/storage-angular';

export interface AccessibilitySettings {
  highContrast: boolean;
  fontSize: 'small' | 'medium' | 'large' | 'extra-large';
  reduceMotion: boolean;
  screenReaderEnabled: boolean;
  darkMode: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AccessibilityService {
  private defaultSettings: AccessibilitySettings = {
    highContrast: false,
    fontSize: 'medium',
    reduceMotion: false,
    screenReaderEnabled: false,
    darkMode: false
  };

  private settingsSubject = new BehaviorSubject<AccessibilitySettings>(this.defaultSettings);
  public settings$ = this.settingsSubject.asObservable();

  constructor(private storage: Storage) {
    this.initStorage();
    this.detectScreenReader();
  }

  private async initStorage() {
    await this.storage.create();
    const savedSettings = await this.storage.get('accessibility_settings');
    if (savedSettings) {
      this.settingsSubject.next({ ...this.defaultSettings, ...savedSettings });
      this.applySettings(this.settingsSubject.value);
    }
  }

  private detectScreenReader() {
    // Check for screen reader using media queries
    const screenReaderQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.updateSetting('reduceMotion', screenReaderQuery.matches);
    
    screenReaderQuery.addEventListener('change', (e) => {
      this.updateSetting('reduceMotion', e.matches);
    });

    // Check for high contrast preference
    const highContrastQuery = window.matchMedia('(prefers-contrast: high)');
    this.updateSetting('highContrast', highContrastQuery.matches);
    
    highContrastQuery.addEventListener('change', (e) => {
      this.updateSetting('highContrast', e.matches);
    });
  }

  async updateSetting(key: keyof AccessibilitySettings, value: any) {
    const currentSettings = this.settingsSubject.value;
    const newSettings = { ...currentSettings, [key]: value };
    
    this.settingsSubject.next(newSettings);
    await this.storage.set('accessibility_settings', newSettings);
    this.applySettings(newSettings);
  }

  private applySettings(settings: AccessibilitySettings) {
    const root = document.documentElement;
    
    // Apply font size
    root.setAttribute('data-font-size', settings.fontSize);
    
    // Apply high contrast
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    
    // Apply reduced motion
    if (settings.reduceMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }
    
    // Apply dark mode
    if (settings.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }

  getCurrentSettings(): AccessibilitySettings {
    return this.settingsSubject.value;
  }
}

// theme/accessibility.scss
:root {
  // Default font sizes
  --font-size-xs: 12px;
  --font-size-sm: 14px;
  --font-size-md: 16px;
  --font-size-lg: 18px;
  --font-size-xl: 20px;
  --font-size-xxl: 24px;
}

// Font size variations
[data-font-size="small"] {
  --font-size-xs: 10px;
  --font-size-sm: 12px;
  --font-size-md: 14px;
  --font-size-lg: 16px;
  --font-size-xl: 18px;
  --font-size-xxl: 20px;
}

[data-font-size="large"] {
  --font-size-xs: 14px;
  --font-size-sm: 16px;
  --font-size-md: 18px;
  --font-size-lg: 20px;
  --font-size-xl: 22px;
  --font-size-xxl: 26px;
}

[data-font-size="extra-large"] {
  --font-size-xs: 16px;
  --font-size-sm: 18px;
  --font-size-md: 20px;
  --font-size-lg: 22px;
  --font-size-xl: 24px;
  --font-size-xxl: 28px;
}

// High contrast theme
.high-contrast {
  --ion-color-primary: #000000;
  --ion-color-secondary: #ffffff;
  --ion-background-color: #ffffff;
  --ion-text-color: #000000;
  --ion-border-color: #000000;
}

// Reduced motion
.reduce-motion * {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
```

#### 4. Keyboard Navigation

```typescript
// keyboard-navigation.directive.ts
import { Directive, ElementRef, HostListener, Input, Output, EventEmitter } from '@angular/core';

@Directive({
  selector: '[appKeyboardNavigation]'
})
export class KeyboardNavigationDirective {
  @Input() navigationItems: any[] = [];
  @Input() currentIndex: number = 0;
  @Output() indexChange = new EventEmitter<number>();
  @Output() itemSelected = new EventEmitter<any>();
  @Output() escapePressed = new EventEmitter<void>();

  constructor(private elementRef: ElementRef) {}

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.navigateDown();
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.navigateUp();
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.selectCurrentItem();
        break;
      case 'Escape':
        event.preventDefault();
        this.escapePressed.emit();
        break;
    }
  }

  private navigateDown() {
    const newIndex = Math.min(this.currentIndex + 1, this.navigationItems.length - 1);
    this.updateIndex(newIndex);
  }

  private navigateUp() {
    const newIndex = Math.max(this.currentIndex - 1, 0);
    this.updateIndex(newIndex);
  }

  private updateIndex(newIndex: number) {
    this.currentIndex = newIndex;
    this.indexChange.emit(newIndex);
    this.focusCurrentItem();
  }

  private selectCurrentItem() {
    if (this.navigationItems[this.currentIndex]) {
      this.itemSelected.emit(this.navigationItems[this.currentIndex]);
    }
  }

  private focusCurrentItem() {
    const items = this.elementRef.nativeElement.querySelectorAll('[data-nav-item]');
    if (items[this.currentIndex]) {
      items[this.currentIndex].focus();
    }
  }
}

// content-list.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-content-list',
  template: `
    <ion-content 
      appKeyboardNavigation
      [navigationItems]="items"
      [currentIndex]="focusedIndex"
      (indexChange)="onIndexChange($event)"
      (itemSelected)="onItemSelect($event)"
      tabindex="0"
      role="listbox"
    >
      <ion-list>
        <ion-item
          *ngFor="let item of items; let i = index"
          [data-nav-item]="i"
          button
          (click)="onItemSelect(item)"
          [class.focused]="focusedIndex === i"
          [attr.tabindex]="focusedIndex === i ? 0 : -1"
          [attr.aria-selected]="focusedIndex === i"
          role="option"
        >
          <ion-label>
            <h2>{{ item.title }}</h2>
            <p>{{ item.description }}</p>
          </ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  `
})
export class ContentListComponent {
  @Input() items: any[] = [];
  @Output() itemSelected = new EventEmitter<any>();
  
  focusedIndex = 0;

  onIndexChange(index: number) {
    this.focusedIndex = index;
  }

  onItemSelect(item: any) {
    this.itemSelected.emit(item);
  }
}
```

---

## 🌐 Multi-Language Implementation

### RTL Support for Arabic

```typescript
// language.service.ts
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Storage } from '@ionic/storage-angular';
import { BehaviorSubject } from 'rxjs';
import { Platform } from '@ionic/angular';

export interface LanguageConfig {
  code: string;
  name: string;
  direction: 'ltr' | 'rtl';
  flag: string;
}

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguageSubject = new BehaviorSubject<string>('en');
  public currentLanguage$ = this.currentLanguageSubject.asObservable();

  private supportedLanguages: LanguageConfig[] = [
    { code: 'en', name: 'English', direction: 'ltr', flag: '🇺🇸' },
    { code: 'ar', name: 'العربية', direction: 'rtl', flag: '🇸🇦' }
  ];

  constructor(
    private translate: TranslateService,
    private storage: Storage,
    private platform: Platform
  ) {
    this.initializeLanguage();
  }

  private async initializeLanguage() {
    await this.storage.create();
    
    // Set default language
    this.translate.setDefaultLang('en');
    
    // Load saved language or detect device language
    const savedLanguage = await this.storage.get('app_language');
    const deviceLanguage = this.getDeviceLanguage();
    const initialLanguage = savedLanguage || deviceLanguage || 'en';
    
    await this.setLanguage(initialLanguage);
  }

  private getDeviceLanguage(): string {
    const deviceLang = navigator.language.split('-')[0];
    return this.supportedLanguages.find(lang => lang.code === deviceLang)?.code || 'en';
  }

  async setLanguage(languageCode: string) {
    if (!this.isLanguageSupported(languageCode)) {
      languageCode = 'en';
    }

    // Set translation language
    this.translate.use(languageCode);
    this.currentLanguageSubject.next(languageCode);
    
    // Apply RTL/LTR direction
    const language = this.getLanguageConfig(languageCode);
    this.applyDirection(language.direction);
    
    // Store language preference
    await this.storage.set('app_language', languageCode);
  }

  private applyDirection(direction: 'ltr' | 'rtl') {
    const htmlElement = document.documentElement;
    htmlElement.setAttribute('dir', direction);
    htmlElement.setAttribute('lang', this.currentLanguageSubject.value);
    
    // Add CSS class for styling
    if (direction === 'rtl') {
      htmlElement.classList.add('rtl');
      htmlElement.classList.remove('ltr');
    } else {
      htmlElement.classList.add('ltr');
      htmlElement.classList.remove('rtl');
    }
  }

  getCurrentLanguage(): string {
    return this.currentLanguageSubject.value;
  }

  getLanguageConfig(code: string): LanguageConfig {
    return this.supportedLanguages.find(lang => lang.code === code) || this.supportedLanguages[0];
  }

  getSupportedLanguages(): LanguageConfig[] {
    return this.supportedLanguages;
  }

  isRTL(): boolean {
    const currentLang = this.getLanguageConfig(this.getCurrentLanguage());
    return currentLang.direction === 'rtl';
  }

  private isLanguageSupported(code: string): boolean {
    return this.supportedLanguages.some(lang => lang.code === code);
  }

  // Translation helper method
  translate(key: string, params?: any): string {
    return this.translate.instant(key, params);
  }
}

// RTL Styling (global.scss)
.rtl {
  ion-content {
    --padding-start: 16px;
    --padding-end: 16px;
  }
  
  ion-item {
    --padding-start: 16px;
    --padding-end: 16px;
  }
  
  ion-button {
    --padding-start: 16px;
    --padding-end: 16px;
  }
  
  .text-start {
    text-align: right !important;
  }
  
  .text-end {
    text-align: left !important;
  }
  
  .margin-start {
    margin-right: var(--ion-margin, 16px) !important;
    margin-left: 0 !important;
  }
  
  .margin-end {
    margin-left: var(--ion-margin, 16px) !important;
    margin-right: 0 !important;
  }
}

.ltr {
  .text-start {
    text-align: left !important;
  }
  
  .text-end {
    text-align: right !important;
  }
}
```

### Language Files Structure

```json
// assets/i18n/en.json
{
  "NAVIGATION": {
    "HOME": "Home",
    "CATEGORIES": "Categories",
    "SEARCH": "Search",
    "FAVORITES": "Favorites",
    "PROFILE": "Profile"
  },
  "CONTENT": {
    "TITLE": "Title",
    "DESCRIPTION": "Description",
    "VIEW_CONTENT": "View Content",
    "DOWNLOAD_CONTENT": "Download Content",
    "ADD_TO_FAVORITES": "Add to Favorites",
    "REMOVE_FROM_FAVORITES": "Remove from Favorites",
    "RATE_CONTENT": "Rate Content",
    "LOADING": "Loading...",
    "NO_CONTENT": "No content available",
    "ERROR_LOADING": "Error loading content"
  },
  "ACCESSIBILITY": {
    "HOME_TAB": "Home tab, navigate to home screen",
    "CATEGORIES_TAB": "Categories tab, browse content categories",
    "SEARCH_TAB": "Search tab, search for content",
    "FAVORITES_TAB": "Favorites tab, view saved content",
    "PROFILE_TAB": "Profile tab, manage your account",
    "PLAY_AUDIO": "Play audio description",
    "PAUSE_AUDIO": "Pause audio",
    "STOP_AUDIO": "Stop audio",
    "CONTENT_CARD": "Content card for {{title}}",
    "RATING": "Rating: {{rating}} out of 5 stars"
  },
  "COMMON": {
    "OK": "OK",
    "CANCEL": "Cancel",
    "SAVE": "Save",
    "DELETE": "Delete",
    "EDIT": "Edit",
    "BACK": "Back",
    "NEXT": "Next",
    "PREVIOUS": "Previous"
  }
}

// assets/i18n/ar.json
{
  "NAVIGATION": {
    "HOME": "الرئيسية",
    "CATEGORIES": "الفئات",
    "SEARCH": "البحث",
    "FAVORITES": "المفضلة",
    "PROFILE": "الملف الشخصي"
  },
  "CONTENT": {
    "TITLE": "العنوان",
    "DESCRIPTION": "الوصف",
    "VIEW_CONTENT": "عرض المحتوى",
    "DOWNLOAD_CONTENT": "تحميل المحتوى",
    "ADD_TO_FAVORITES": "إضافة للمفضلة",
    "REMOVE_FROM_FAVORITES": "إزالة من المفضلة",
    "RATE_CONTENT": "تقييم المحتوى",
    "LOADING": "جاري التحميل...",
    "NO_CONTENT": "لا يوجد محتوى متاح",
    "ERROR_LOADING": "خطأ في تحميل المحتوى"
  },
  "ACCESSIBILITY": {
    "HOME_TAB": "تبويب الرئيسية، الانتقال إلى الشاشة الرئيسية",
    "CATEGORIES_TAB": "تبويب الفئات، تصفح فئات المحتوى",
    "SEARCH_TAB": "تبويب البحث، البحث عن المحتوى",
    "FAVORITES_TAB": "تبويب المفضلة، عرض المحتوى المحفوظ",
    "PROFILE_TAB": "تبويب الملف الشخصي، إدارة حسابك",
    "PLAY_AUDIO": "تشغيل الوصف الصوتي",
    "PAUSE_AUDIO": "إيقاف مؤقت للصوت",
    "STOP_AUDIO": "إيقاف الصوت",
    "CONTENT_CARD": "بطاقة محتوى لـ {{title}}",
    "RATING": "التقييم: {{rating}} من 5 نجوم"
  },
  "COMMON": {
    "OK": "موافق",
    "CANCEL": "إلغاء",
    "SAVE": "حفظ",
    "DELETE": "حذف",
    "EDIT": "تعديل",
    "BACK": "رجوع",
    "NEXT": "التالي",
    "PREVIOUS": "السابق"
  }
}
```

---

## 📱 Key Screen Implementations

### 1. Home Screen

```typescript
// home.page.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, RefresherCustomEvent } from '@ionic/angular';
import { Subject, takeUntil } from 'rxjs';
import { ContentService } from '../services/content.service';
import { CategoryService } from '../services/category.service';
import { LanguageService } from '../services/language.service';
import { AccessibilityService } from '../services/accessibility.service';
import { TextToSpeechService } from '../services/text-to-speech.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  featuredContent: any[] = [];
  categories: any[] = [];
  recentContent: any[] = [];
  loading = true;
  error: string | null = null;
  
  constructor(
    private router: Router,
    private loadingController: LoadingController,
    private contentService: ContentService,
    private categoryService: CategoryService,
    private languageService: LanguageService,
    private accessibilityService: AccessibilityService,
    private ttsService: TextToSpeechService
  ) {}

  ngOnInit() {
    this.loadHomeData();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  async loadHomeData() {
    const loading = await this.loadingController.create({
      message: this.languageService.translate('CONTENT.LOADING')
    });
    await loading.present();

    try {
      // Load featured content, categories, and recent content in parallel
      const [featured, categories, recent] = await Promise.all([
        this.contentService.getFeaturedContent().toPromise(),
        this.categoryService.getCategories().toPromise(),
        this.contentService.getRecentContent().toPromise()
      ]);

      this.featuredContent = featured;
      this.categories = categories;
      this.recentContent = recent;
      this.error = null;
    } catch (error) {
      this.error = this.languageService.translate('CONTENT.ERROR_LOADING');
      console.error('Error loading home data:', error);
    } finally {
      this.loading = false;
      await loading.dismiss();
    }
  }

  async onRefresh(event: RefresherCustomEvent) {
    await this.loadHomeData();
    event.target.complete();
  }

  onContentSelect(content: any) {
    this.router.navigate(['/content', content.id]);
  }

  onCategorySelect(category: any) {
    this.router.navigate(['/categories', category.id]);
  }

  async playContentDescription(content: any) {
    const description = `${content.title}. ${content.description}`;
    await this.ttsService.speak(description);
  }
}

// home.page.html
<ion-header [translucent]="true">
  <ion-toolbar>
    <ion-title>{{ 'NAVIGATION.HOME' | translate }}</ion-title>
  </ion-toolbar>
</ion-header>

<ion-content [fullscreen]="true">
  <ion-refresher slot="fixed" (ionRefresh)="onRefresh($event)">
    <ion-refresher-content></ion-refresher-content>
  </ion-refresher>

  <div class="home-container" *ngIf="!loading; else loadingTemplate">
    <!-- Featured Content Section -->
    <section class="featured-section" *ngIf="featuredContent.length > 0">
      <h2 class="section-title">{{ 'HOME.FEATURED_CONTENT' | translate }}</h2>
      <ion-slides [options]="{ slidesPerView: 1.2, spaceBetween: 16 }">
        <ion-slide *ngFor="let content of featuredContent">
          <app-content-card 
            [content]="content"
            [featured]="true"
            (contentSelected)="onContentSelect($event)"
            (playDescription)="playContentDescription($event)"
          ></app-content-card>
        </ion-slide>
      </ion-slides>
    </section>

    <!-- Categories Section -->
    <section class="categories-section" *ngIf="categories.length > 0">
      <h2 class="section-title">{{ 'NAVIGATION.CATEGORIES' | translate }}</h2>
      <ion-grid>
        <ion-row>
          <ion-col size="6" *ngFor="let category of categories">
            <app-category-card 
              [category]="category"
              (categorySelected)="onCategorySelect($event)"
            ></app-category-card>
          </ion-col>
        </ion-row>
      </ion-grid>
    </section>

    <!-- Recent Content Section -->
    <section class="recent-section" *ngIf="recentContent.length > 0">
      <h2 class="section-title">{{ 'HOME.RECENT_CONTENT' | translate }}</h2>
      <ion-list>
        <app-content-card 
          *ngFor="let content of recentContent"
          [content]="content"
          [compact]="true"
          (contentSelected)="onContentSelect($event)"
          (playDescription)="playContentDescription($event)"
        ></app-content-card>
      </ion-list>
    </section>
  </div>

  <!-- Loading Template -->
  <ng-template #loadingTemplate>
    <div class="loading-container">
      <ion-spinner name="crescent"></ion-spinner>
      <p>{{ 'CONTENT.LOADING' | translate }}</p>
    </div>
  </ng-template>

  <!-- Error State -->
  <div class="error-container" *ngIf="error">
    <ion-icon name="alert-circle-outline" size="large"></ion-icon>
    <p>{{ error }}</p>
    <ion-button (click)="loadHomeData()" fill="outline">
      {{ 'COMMON.RETRY' | translate }}
    </ion-button>
  </div>
</ion-content>

### 2. Content Detail Screen

**content-detail.page.ts**
```typescript
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ToastController, ActionSheetController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { Subject, takeUntil } from 'rxjs';
import { ContentService } from '../services/content.service';
import { FavoritesService } from '../services/favorites.service';
import { TextToSpeechService } from '../services/text-to-speech.service';
import { AuthService } from '../services/auth.service';
import { AccessibilityService } from '../services/accessibility.service';

@Component({
  selector: 'app-content-detail',
  templateUrl: './content-detail.page.html',
  styleUrls: ['./content-detail.page.scss']
})
export class ContentDetailPage implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  contentId: string;
  content: any;
  isLoading = true;
  isFavorite = false;
  userRating = 0;
  isPlaying = false;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contentService: ContentService,
    private favoritesService: FavoritesService,
    private ttsService: TextToSpeechService,
    private authService: AuthService,
    private accessibilityService: AccessibilityService,
    private alertController: AlertController,
    private toastController: ToastController,
    private actionSheetController: ActionSheetController,
    private translate: TranslateService
  ) {}

  ngOnInit() {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.loadContent();
    this.checkFavoriteStatus();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.ttsService.stop();
  }

  async loadContent() {
    try {
      this.content = await this.contentService.getContent(this.contentId).toPromise();
      await this.contentService.viewContent(this.contentId).toPromise();
      this.isLoading = false;
      
      // Announce content loaded for screen readers
      if (this.accessibilityService.isScreenReaderEnabled()) {
        this.accessibilityService.announceForScreenReader(
          this.translate.instant('accessibility.contentLoaded', { title: this.content.title })
        );
      }
    } catch (error) {
      this.isLoading = false;
      this.showError('Error loading content');
    }
  }

  async checkFavoriteStatus() {
    if (this.authService.isAuthenticated()) {
      try {
        const favorites = await this.favoritesService.getFavorites().toPromise();
        this.isFavorite = favorites.some((fav: any) => fav.id === this.contentId);
      } catch (error) {
        console.error('Error checking favorite status:', error);
      }
    }
  }

  async toggleFavorite() {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }

    try {
      if (this.isFavorite) {
        await this.favoritesService.removeFavorite(this.contentId).toPromise();
        this.isFavorite = false;
        this.showToast(this.translate.instant('favorites.removed'));
      } else {
        await this.favoritesService.addFavorite(this.contentId).toPromise();
        this.isFavorite = true;
        this.showToast(this.translate.instant('favorites.added'));
      }
    } catch (error) {
      this.showError('Error updating favorites');
    }
  }

  async togglePlayback() {
    if (this.isPlaying) {
      this.ttsService.stop();
      this.isPlaying = false;
    } else {
      await this.ttsService.speak(this.content.description);
      this.isPlaying = true;
    }
  }

  async downloadContent() {
    try {
      await this.contentService.downloadContent(this.contentId).toPromise();
      this.showToast(this.translate.instant('content.downloadStarted'));
    } catch (error) {
      this.showError('Error downloading content');
    }
  }

  async rateContent(rating: number) {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }

    try {
      await this.contentService.rateContent(this.contentId, rating).toPromise();
      this.userRating = rating;
      this.showToast(this.translate.instant('content.ratingSubmitted'));
    } catch (error) {
      this.showError('Error submitting rating');
    }
  }

  async showError(message: string) {
    const alert = await this.alertController.create({
      header: this.translate.instant('common.error'),
      message: this.translate.instant(message),
      buttons: ['OK']
    });
    await alert.present();
  }

  async showToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom'
    });
    await toast.present();
  }
}
```

**content-detail.page.html**
```html
<ion-header>
  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-back-button [text]="'common.back' | translate"></ion-back-button>
    </ion-buttons>
    <ion-title>{{ content?.title }}</ion-title>
    <ion-buttons slot="end">
      <ion-button 
        fill="clear" 
        (click)="toggleFavorite()"
        [attr.aria-label]="(isFavorite ? 'favorites.remove' : 'favorites.add') | translate">
        <ion-icon 
          [name]="isFavorite ? 'heart' : 'heart-outline'"
          [color]="isFavorite ? 'danger' : 'medium'">
        </ion-icon>
      </ion-button>
    </ion-buttons>
  </ion-toolbar>
</ion-header>

<ion-content>
  <div *ngIf="isLoading" class="loading-container">
    <ion-spinner></ion-spinner>
    <p>{{ 'common.loading' | translate }}</p>
  </div>

  <div *ngIf="!isLoading && content" class="content-container">
    <!-- Content Header -->
    <div class="content-header">
      <h1 [attr.aria-level]="1">{{ content.title }}</h1>
      <p class="content-meta">
        {{ 'content.category' | translate }}: {{ content.category?.name }}
      </p>
      <p class="content-meta">
        {{ 'content.publishedOn' | translate }}: {{ content.created_at | date }}
      </p>
    </div>

    <!-- Action Buttons -->
    <div class="action-buttons">
      <ion-button 
        fill="outline" 
        (click)="togglePlayback()"
        [attr.aria-label]="(isPlaying ? 'accessibility.stopReading' : 'accessibility.startReading') | translate">
        <ion-icon [name]="isPlaying ? 'pause' : 'play'" slot="start"></ion-icon>
        {{ (isPlaying ? 'content.stopReading' : 'content.startReading') | translate }}
      </ion-button>
      
      <ion-button 
        fill="outline" 
        (click)="downloadContent()"
        [attr.aria-label]="'content.download' | translate">
        <ion-icon name="download" slot="start"></ion-icon>
        {{ 'content.download' | translate }}
      </ion-button>
    </div>

    <!-- Content Body -->
    <div class="content-body">
      <div [innerHTML]="content.description" [attr.aria-label]="'content.description' | translate"></div>
    </div>

    <!-- Rating Section -->
    <div class="rating-section" *ngIf="authService.isAuthenticated()">
      <h3 [attr.aria-level]="3">{{ 'content.rateThis' | translate }}</h3>
      <div class="rating-stars" role="radiogroup" [attr.aria-label]="'content.rating' | translate">
        <ion-button 
          *ngFor="let star of [1,2,3,4,5]" 
          fill="clear" 
          (click)="rateContent(star)"
          [attr.aria-label]="'content.rateStar' | translate: {star: star}"
          role="radio"
          [attr.aria-checked]="userRating >= star">
          <ion-icon 
            [name]="userRating >= star ? 'star' : 'star-outline'"
            [color]="userRating >= star ? 'warning' : 'medium'">
          </ion-icon>
        </ion-button>
      </div>
    </div>
  </div>
</ion-content>
```

## Offline Capabilities

### 1. Offline Storage Service

**offline-storage.service.ts**
```typescript
import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Network } from '@capacitor/network';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OfflineStorageService {
  private isOnline$ = new BehaviorSubject<boolean>(true);
  private offlineQueue: any[] = [];

  constructor(private storage: Storage) {
    this.initStorage();
    this.initNetworkListener();
  }

  async initStorage() {
    await this.storage.create();
  }

  async initNetworkListener() {
    const status = await Network.getStatus();
    this.isOnline$.next(status.connected);

    Network.addListener('networkStatusChange', (status) => {
      this.isOnline$.next(status.connected);
      if (status.connected) {
        this.processOfflineQueue();
      }
    });
  }

  getNetworkStatus(): Observable<boolean> {
    return this.isOnline$.asObservable();
  }

  async cacheContent(key: string, data: any): Promise<void> {
    await this.storage.set(`cache_${key}`, {
      data,
      timestamp: Date.now(),
      ttl: 24 * 60 * 60 * 1000 // 24 hours
    });
  }

  async getCachedContent(key: string): Promise<any> {
    const cached = await this.storage.get(`cache_${key}`);
    if (!cached) return null;

    const isExpired = Date.now() - cached.timestamp > cached.ttl;
    if (isExpired) {
      await this.storage.remove(`cache_${key}`);
      return null;
    }

    return cached.data;
  }

  async addToOfflineQueue(action: any): Promise<void> {
    this.offlineQueue.push(action);
    await this.storage.set('offline_queue', this.offlineQueue);
  }

  async processOfflineQueue(): Promise<void> {
    const queue = await this.storage.get('offline_queue') || [];
    
    for (const action of queue) {
      try {
        // Process each queued action
        await this.executeAction(action);
      } catch (error) {
        console.error('Failed to process offline action:', error);
      }
    }

    // Clear processed queue
    await this.storage.remove('offline_queue');
    this.offlineQueue = [];
  }

  private async executeAction(action: any): Promise<void> {
    // Implementation depends on action type
    switch (action.type) {
      case 'RATE_CONTENT':
        // Execute rating API call
        break;
      case 'ADD_FAVORITE':
        // Execute add favorite API call
        break;
      // Add more action types as needed
    }
  }
}
```

### 2. Content Synchronization

**sync.service.ts**
```typescript
import { Injectable } from '@angular/core';
import { ContentService } from './content.service';
import { OfflineStorageService } from './offline-storage.service';
import { ToastController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class SyncService {
  constructor(
    private contentService: ContentService,
    private offlineStorage: OfflineStorageService,
    private toastController: ToastController,
    private translate: TranslateService
  ) {}

  async syncFavoriteContent(): Promise<void> {
    try {
      const favorites = await this.contentService.getFavorites().toPromise();
      
      for (const favorite of favorites) {
        const content = await this.contentService.getContent(favorite.id).toPromise();
        await this.offlineStorage.cacheContent(`content_${favorite.id}`, content);
      }

      this.showToast(this.translate.instant('sync.favoritesDownloaded'));
    } catch (error) {
      this.showToast(this.translate.instant('sync.downloadFailed'));
    }
  }

  async syncRecentContent(): Promise<void> {
    try {
      const recentContent = await this.contentService.fetchContents({ per_page: 20 }).toPromise();
      
      for (const content of recentContent.data) {
        await this.offlineStorage.cacheContent(`content_${content.id}`, content);
      }

      this.showToast(this.translate.instant('sync.recentContentDownloaded'));
    } catch (error) {
      this.showToast(this.translate.instant('sync.downloadFailed'));
    }
  }

  private async showToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom'
    });
    await toast.present();
  }
}
```

## Testing Strategy

### 1. Accessibility Testing

**accessibility.spec.ts**
```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomePage } from './home.page';
import { AccessibilityService } from '../services/accessibility.service';
import { By } from '@angular/platform-browser';

describe('HomePage Accessibility', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;
  let accessibilityService: jasmine.SpyObj<AccessibilityService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('AccessibilityService', ['announceForScreenReader', 'isScreenReaderEnabled']);

    await TestBed.configureTestingModule({
      declarations: [HomePage],
      providers: [
        { provide: AccessibilityService, useValue: spy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    accessibilityService = TestBed.inject(AccessibilityService) as jasmine.SpyObj<AccessibilityService>;
  });

  it('should have proper ARIA labels on interactive elements', () => {
    fixture.detectChanges();
    
    const buttons = fixture.debugElement.queryAll(By.css('ion-button'));
    buttons.forEach(button => {
      expect(button.nativeElement.getAttribute('aria-label')).toBeTruthy();
    });
  });

  it('should have proper heading hierarchy', () => {
    fixture.detectChanges();
    
    const h1 = fixture.debugElement.query(By.css('h1'));
    const h2s = fixture.debugElement.queryAll(By.css('h2'));
    const h3s = fixture.debugElement.queryAll(By.css('h3'));
    
    expect(h1).toBeTruthy();
    expect(h1.nativeElement.getAttribute('aria-level')).toBe('1');
    
    h2s.forEach(h2 => {
      expect(h2.nativeElement.getAttribute('aria-level')).toBe('2');
    });
    
    h3s.forEach(h3 => {
      expect(h3.nativeElement.getAttribute('aria-level')).toBe('3');
    });
  });

  it('should announce screen load for screen readers', () => {
    accessibilityService.isScreenReaderEnabled.and.returnValue(true);
    
    component.ngOnInit();
    
    expect(accessibilityService.announceForScreenReader).toHaveBeenCalled();
  });
});
```

### 2. API Integration Testing

**api-integration.spec.ts**
```typescript
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ContentService } from './content.service';
import { AuthService } from './auth.service';

describe('ContentService API Integration', () => {
  let service: ContentService;
  let httpMock: HttpTestingController;
  let authService: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    const authSpy = jasmine.createSpyObj('AuthService', ['getToken']);
    
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        ContentService,
        { provide: AuthService, useValue: authSpy }
      ]
    });
    
    service = TestBed.inject(ContentService);
    httpMock = TestBed.inject(HttpTestingController);
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch content with proper headers', () => {
    const mockContent = { id: 1, title: 'Test Content' };
    authService.getToken.and.returnValue('test-token');

    service.getContent('1').subscribe(content => {
      expect(content).toEqual(mockContent);
    });

    const req = httpMock.expectOne('/api/contents/1');
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe('Bearer test-token');
    expect(req.request.headers.get('Accept')).toBe('application/json');
    
    req.flush(mockContent);
  });

  it('should handle API errors gracefully', () => {
    service.getContent('1').subscribe(
      () => fail('Should have failed'),
      error => {
        expect(error.status).toBe(404);
      }
    );

    const req = httpMock.expectOne('/api/contents/1');
    req.flush('Content not found', { status: 404, statusText: 'Not Found' });
  });
});
```

## Deployment

### 1. Build Configuration

**ionic.config.json**
```json
{
  "name": "darbna-mobile",
  "integrations": {
    "capacitor": {}
  },
  "type": "angular",
  "id": "darbna-mobile"
}
```

**capacitor.config.ts**
```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.darbna.mobile',
  appName: 'Darbna',
  webDir: 'dist',
  bundledWebRuntime: false,
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#1976d2',
      showSpinner: false
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert']
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample',
      iconColor: '#1976d2'
    }
  }
};

export default config;
```

### 2. Build Scripts

**package.json** (build scripts)
```json
{
  "scripts": {
    "build": "ng build",
    "build:prod": "ng build --configuration=production",
    "ionic:build": "ng build",
    "ionic:serve": "ng serve",
    "android:build": "ionic capacitor build android",
    "android:run": "ionic capacitor run android",
    "ios:build": "ionic capacitor build ios",
    "ios:run": "ionic capacitor run ios",
    "sync": "ionic capacitor sync",
    "copy": "ionic capacitor copy"
  }
}
```

## Development Checklist

### Phase 1: Project Setup (Weeks 1-2)
- [ ] Initialize Ionic Angular project
- [ ] Install and configure dependencies
- [ ] Set up project structure and routing
- [ ] Configure Capacitor for native functionality
- [ ] Set up development environment

### Phase 2: Core Services (Weeks 3-4)
- [ ] Implement AuthService with Laravel Sanctum
- [ ] Create ContentService for API integration
- [ ] Develop FavoritesService
- [ ] Build OfflineStorageService
- [ ] Set up error handling and logging

### Phase 3: Accessibility Implementation (Weeks 5-6)
- [ ] Create AccessibilityService
- [ ] Implement TextToSpeechService
- [ ] Add screen reader support
- [ ] Implement keyboard navigation
- [ ] Add high contrast and font scaling

### Phase 4: Multi-language Support (Weeks 7-8)
- [ ] Set up ngx-translate
- [ ] Create language files (Arabic, English)
- [ ] Implement RTL support
- [ ] Test language switching
- [ ] Validate translations

### Phase 5: UI Implementation (Weeks 9-10)
- [ ] Build Home page
- [ ] Create Content Detail page
- [ ] Implement navigation structure
- [ ] Add loading states and error handling
- [ ] Style components for accessibility

### Phase 6: Testing & Optimization (Weeks 11-12)
- [ ] Write unit tests
- [ ] Perform accessibility testing
- [ ] Test API integration
- [ ] Optimize performance
- [ ] Test offline functionality
- [ ] Prepare for deployment

### Final Deliverables
- [ ] Fully functional Ionic Angular mobile app
- [ ] WCAG 2.1 AA compliant accessibility features
- [ ] Multi-language support (Arabic RTL, English LTR)
- [ ] Offline capabilities
- [ ] Complete test suite
- [ ] Deployment-ready build
- [ ] Documentation and user guides
  }

  if (error) {
    return (
      <ErrorMessage 
        message={t('error.contentNotFound')}
        onRetry={() => queryClient.invalidateQueries(['content', contentId])}
      />
    );
  }

  const contentData = content?.data;

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text 
          style={styles.title}
          accessibilityRole="header"
          accessibilityLevel={1}
        >
          {contentData?.title}
        </Text>
        
        <View style={styles.metadata}>
          <Text style={styles.category}>
            {contentData?.category?.name}
          </Text>
          <Text style={styles.stats}>
            {contentData?.stats?.views_count} {t('content.views')} • 
            {contentData?.stats?.downloads_count} {t('content.downloads')}
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handlePlayAudio}
            accessibilityRole="button"
            accessibilityLabel={isPlaying ? t('accessibility.stopAudio') : t('accessibility.playAudio')}
          >
            <Icon name={isPlaying ? 'pause' : 'play'} size={20} color="#007AFF" />
            <Text style={styles.actionButtonText}>
              {isPlaying ? t('content.stopAudio') : t('content.playAudio')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleToggleFavorite}
            accessibilityRole="button"
            accessibilityLabel={
              contentData?.user_interactions?.is_favorite 
                ? t('accessibility.removeFromFavorites')
                : t('accessibility.addToFavorites')
            }
          >
            <Icon 
              name={contentData?.user_interactions?.is_favorite ? 'heart' : 'heart-outline'} 
              size={20} 
              color={contentData?.user_interactions?.is_favorite ? '#FF3B30' : '#007AFF'} 
            />
            <Text style={styles.actionButtonText}>
              {contentData?.user_interactions?.is_favorite 
                ? t('content.removeFromFavorites')
                : t('content.addToFavorites')
              }
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleShare}
            accessibilityRole="button"
            accessibilityLabel={t('accessibility.shareContent')}
          >
            <Icon name="share" size={20} color="#007AFF" />
            <Text style={styles.actionButtonText}>{t('content.share')}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content Description */}
      <View style={styles.section}>
        <Text 
          style={styles.sectionTitle}
          accessibilityRole="header"
          accessibilityLevel={2}
        >
          {t('content.description')}
        </Text>
        <Text style={styles.description}>
          {contentData?.description}
        </Text>
      </View>

      {/* Content Viewer */}
      <ContentViewer 
        content={contentData}
        onDownload={() => {
          if (user) {
            analyticsService.recordDownload(contentId);
          }
        }}
      />

      {/* Rating Section */}
      <View style={styles.section}>
        <Text 
          style={styles.sectionTitle}
          accessibilityRole="header"
          accessibilityLevel={2}
        >
          {t('content.rating')}
        </Text>
        
        <RatingComponent
          averageRating={contentData?.stats?.average_rating}
          ratingsCount={contentData?.stats?.ratings_count}
          userRating={contentData?.user_interactions?.user_rating}
          onRate={handleRating}
          disabled={!user}
        />
      </View>
    </ScrollView>
  );
};

export default ContentDetailScreen;
```

---

## 📊 Offline Capabilities

### Content Caching Strategy

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-netinfo/netinfo';
import RNFS from 'react-native-fs';

class OfflineManager {
  constructor() {
    this.isOnline = true;
    this.setupNetworkListener();
  }

  setupNetworkListener() {
    NetInfo.addEventListener(state => {
      this.isOnline = state.isConnected;
      if (this.isOnline) {
        this.syncPendingActions();
      }
    });
  }

  // Cache content for offline viewing
  async cacheContent(content) {
    try {
      const cacheKey = `content_${content.id}`;
      
      // Cache content metadata
      await AsyncStorage.setItem(cacheKey, JSON.stringify(content));
      
      // Download and cache media files
      if (content.media && content.media.length > 0) {
        for (const media of content.media) {
          await this.downloadFile(media.url, `${content.id}_${media.id}`);
        }
      }
      
      // Add to cached content list
      const cachedList = await this.getCachedContentList();
      cachedList.push(content.id);
      await AsyncStorage.setItem('cached_content_list', JSON.stringify(cachedList));
      
      return true;
    } catch (error) {
      console.error('Failed to cache content:', error);
      return false;
    }
  }

  // Download file to local storage
  async downloadFile(url, filename) {
    const downloadDest = `${RNFS.DocumentDirectoryPath}/${filename}`;
    
    const download = RNFS.downloadFile({
      fromUrl: url,
      toFile: downloadDest,
      background: true,
      discretionary: true,
      cacheable: true
    });

    await download.promise;
    return downloadDest;
  }

  // Get cached content
  async getCachedContent(contentId) {
    try {
      const cacheKey = `content_${contentId}`;
      const cachedData = await AsyncStorage.getItem(cacheKey);
      return cachedData ? JSON.parse(cachedData) : null;
    } catch (error) {
      console.error('Failed to get cached content:', error);
      return null;
    }
  }

  // Get list of cached content IDs
  async getCachedContentList() {
    try {
      const cachedList = await AsyncStorage.getItem('cached_content_list');
      return cachedList ? JSON.parse(cachedList) : [];
    } catch (error) {
      console.error('Failed to get cached content list:', error);
      return [];
    }
  }

  // Queue actions for when online
  async queueAction(action) {
    try {
      const pendingActions = await this.getPendingActions();
      pendingActions.push({
        ...action,
        timestamp: Date.now()
      });
      await AsyncStorage.setItem('pending_actions', JSON.stringify(pendingActions));
    } catch (error) {
      console.error('Failed to queue action:', error);
    }
  }

  // Get pending actions
  async getPendingActions() {
    try {
      const actions = await AsyncStorage.getItem('pending_actions');
      return actions ? JSON.parse(actions) : [];
    } catch (error) {
      console.error('Failed to get pending actions:', error);
      return [];
    }
  }

  // Sync pending actions when online
  async syncPendingActions() {
    if (!this.isOnline) return;

    try {
      const pendingActions = await this.getPendingActions();
      
      for (const action of pendingActions) {
        try {
          await this.executeAction(action);
        } catch (error) {
          console.error('Failed to sync action:', error);
          // Keep failed actions for retry
          continue;
        }
      }
      
      // Clear successfully synced actions
      await AsyncStorage.removeItem('pending_actions');
    } catch (error) {
      console.error('Failed to sync pending actions:', error);
    }
  }

  // Execute queued action
  async executeAction(action) {
    switch (action.type) {
      case 'RATE_CONTENT':
        await contentService.rateContent(action.contentId, action.rating, action.review);
        break;
      case 'ADD_FAVORITE':
        await favoritesService.addToFavorites(action.contentId);
        break;
      case 'REMOVE_FAVORITE':
        await favoritesService.removeFromFavorites(action.contentId);
        break;
      case 'RECORD_VIEW':
        await analyticsService.recordView(action.contentId);
        break;
      case 'RECORD_DOWNLOAD':
        await analyticsService.recordDownload(action.contentId);
        break;
      default:
        console.warn('Unknown action type:', action.type);
    }
  }

  // Clear cache
  async clearCache() {
    try {
      const cachedList = await this.getCachedContentList();
      
      // Remove cached files
      for (const contentId of cachedList) {
        await AsyncStorage.removeItem(`content_${contentId}`);
        // Remove downloaded files
        const files = await RNFS.readDir(RNFS.DocumentDirectoryPath);
        for (const file of files) {
          if (file.name.startsWith(`${contentId}_`)) {
            await RNFS.unlink(file.path);
          }
        }
      }
      
      await AsyncStorage.removeItem('cached_content_list');
    } catch (error) {
      console.error('Failed to clear cache:', error);
    }
  }
}

export default new OfflineManager();
```

---

## 🧪 Testing Strategy

### Accessibility Testing

```javascript
// __tests__/accessibility/AccessibilityTest.js
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { HomeScreen } from '../src/screens';
import { TestWrapper } from './utils/TestWrapper';

describe('Accessibility Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should have proper accessibility labels', async () => {
    const { getByLabelText } = render(
      <TestWrapper>
        <HomeScreen />
      </TestWrapper>
    );

    // Test navigation accessibility
    expect(getByLabelText('Home tab, navigate to home screen')).toBeTruthy();
    expect(getByLabelText('Categories tab, browse content categories')).toBeTruthy();
    expect(getByLabelText('Search tab, search for content')).toBeTruthy();
  });

  test('should support keyboard navigation', () => {
    const { getByTestId } = render(
      <TestWrapper>
        <HomeScreen />
      </TestWrapper>
    );

    const contentList = getByTestId('content-list');
    
    // Simulate arrow key navigation
    fireEvent(contentList, 'onKeyPress', {
      nativeEvent: { key: 'ArrowDown' }
    });
    
    // Verify focus moved to next item
    expect(AccessibilityInfo.setAccessibilityFocus).toHaveBeenCalled();
  });

  test('should announce screen changes', async () => {
    const mockAnnounce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
    
    render(
      <TestWrapper>
        <HomeScreen />
      </TestWrapper>
    );

    expect(mockAnnounce).toHaveBeenCalledWith(
      expect.stringContaining('Home screen loaded')
    );
  });

  test('should support text scaling', () => {
    const { getByText } = render(
      <TestWrapper accessibilitySettings={{ fontSize: 'large' }}>
        <HomeScreen />
      </TestWrapper>
    );

    const titleElement = getByText('Welcome to Darbna');
    expect(titleElement.props.style).toMatchObject({
      fontSize: expect.any(Number)
    });
  });

  test('should work with high contrast mode', () => {
    const { container } = render(
      <TestWrapper accessibilitySettings={{ highContrast: true }}>
        <HomeScreen />
      </TestWrapper>
    );

    // Verify high contrast colors are applied
    expect(container).toHaveStyle({
      backgroundColor: '#FFFFFF'
    });
  });
});
```

### API Integration Testing

```javascript
// __tests__/api/ContentServiceTest.js
import { contentService } from '../src/services';
import { mockApiResponse } from './utils/mockData';

// Mock axios
jest.mock('axios');

describe('Content Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should fetch content list with proper parameters', async () => {
    const mockResponse = mockApiResponse.contentList;
    axios.get.mockResolvedValue({ data: mockResponse });

    const result = await contentService.fetchContents({
      page: 1,
      per_page: 15,
      category_id: 1,
      lang: 'en'
    });

    expect(axios.get).toHaveBeenCalledWith('/contents', {
      params: {
        page: 1,
        per_page: 15,
        category_id: 1,
        lang: 'en'
      }
    });
    expect(result).toEqual(mockResponse);
  });

  test('should handle API errors gracefully', async () => {
    const errorMessage = 'Network Error';
    axios.get.mockRejectedValue(new Error(errorMessage));

    await expect(contentService.fetchContents()).rejects.toThrow(errorMessage);
  });

  test('should record content view', async () => {
    axios.post.mockResolvedValue({ data: { success: true } });

    await contentService.recordView(123);

    expect(axios.post).toHaveBeenCalledWith('/contents/123/view');
  });

  test('should rate content with review', async () => {
    const mockResponse = { success: true };
    axios.post.mockResolvedValue({ data: mockResponse });

    const result = await contentService.rateContent(123, 5, 'Excellent content!');

    expect(axios.post).toHaveBeenCalledWith('/contents/123/rate', {
      rating: 5,
      review: 'Excellent content!'
    });
    expect(result).toEqual(mockResponse);
  });
});
```

---

## 🚀 Deployment & Distribution

### Build Configuration

```javascript
// React Native - android/app/build.gradle
android {
    compileSdkVersion rootProject.ext.compileSdkVersion
    buildToolsVersion rootProject.ext.buildToolsVersion

    defaultConfig {
        applicationId "com.darbna.app"
        minSdkVersion rootProject.ext.minSdkVersion
        targetSdkVersion rootProject.ext.targetSdkVersion
        versionCode 1
        versionName "1.0.0"
        multiDexEnabled true
        
        // Accessibility support
        resConfigs "en", "ar"
    }

    signingConfigs {
        release {
            if (project.hasProperty('MYAPP_RELEASE_STORE_FILE')) {
                storeFile file(MYAPP_RELEASE_STORE_FILE)
                storePassword MYAPP_RELEASE_STORE_PASSWORD
                keyAlias MYAPP_RELEASE_KEY_ALIAS
                keyPassword MYAPP_RELEASE_KEY_PASSWORD
            }
        }
    }

    buildTypes {
        release {
            minifyEnabled enableProguardInReleaseBuilds
            proguardFiles getDefaultProguardFile("proguard-android.txt"), "proguard-rules.pro"
            signingConfig signingConfigs.release
        }
    }
}

// iOS - ios/Darbna/Info.plist
<key>UIAccessibilityTraits</key>
<string>UIAccessibilityTraitNone</string>
<key>UIRequiredDeviceCapabilities</key>
<array>
    <string>armv7</string>
</array>
<key>UISupportedInterfaceOrientations</key>
<array>
    <string>UIInterfaceOrientationPortrait</string>
    <string>UIInterfaceOrientationLandscapeLeft</string>
    <string>UIInterfaceOrientationLandscapeRight</string>
</array>
<key>CFBundleLocalizations</key>
<array>
    <string>en</string>
    <string>ar</string>
</array>
```

### Environment Configuration

```javascript
// config/environment.js
const environments = {
  development: {
    API_BASE_URL: 'http://localhost:8000/api',
    API_TIMEOUT: 10000,
    ENABLE_LOGGING: true,
    ENABLE_FLIPPER: true
  },
  staging: {
    API_BASE_URL: 'https://staging.darbna.app/api',
    API_TIMEOUT: 15000,
    ENABLE_LOGGING: true,
    ENABLE_FLIPPER: false
  },
  production: {
    API_BASE_URL: 'https://api.darbna.app/api',
    API_TIMEOUT: 20000,
    ENABLE_LOGGING: false,
    ENABLE_FLIPPER: false
  }
};

const environment = __DEV__ ? 'development' : 'production';

export default environments[environment];
```

---

## 📋 Development Checklist

### Phase 1: Setup & Core Features (Weeks 1-4)
- [ ] Project setup and environment configuration
- [ ] Navigation structure implementation
- [ ] API service layer development
- [ ] Authentication flow (login, register, logout)
- [ ] Basic UI components library
- [ ] Home screen with featured content
- [ ] Content listing and detail screens
- [ ] Category browsing functionality

### Phase 2: Accessibility & Language Support (Weeks 5-6)
- [ ] Screen reader support implementation
- [ ] Text-to-speech integration
- [ ] Keyboard navigation support
- [ ] High contrast mode
- [ ] Font scaling support
- [ ] Arabic language integration
- [ ] RTL layout support
- [ ] Accessibility testing

### Phase 3: Advanced Features (Weeks 7-8)
- [ ] Search functionality
- [ ] Favorites management
- [ ] Content rating system
- [ ] Offline content caching
- [ ] Push notifications
- [ ] Content sharing
- [ ] User profile management

### Phase 4: Testing & Optimization (Weeks 9-10)
- [ ] Unit testing implementation
- [ ] Integration testing
- [ ] Accessibility testing
- [ ] Performance optimization
- [ ] Memory leak detection
- [ ] Battery usage optimization
- [ ] Network efficiency testing

### Phase 5: Deployment & Launch (Weeks 11-12)
- [ ] App store preparation
- [ ] Beta testing with real users
- [ ] Accessibility compliance verification
- [ ] Security audit
- [ ] Performance monitoring setup
- [ ] App store submission
- [ ] Launch preparation

---

## 📞 Support & Resources

### Development Resources
- **React Native Documentation**: https://reactnative.dev/
- **Flutter Documentation**: https://flutter.dev/
- **WCAG 2.1 Guidelines**: https://www.w3.org/WAI/WCAG21/quickref/
- **React Native Accessibility**: https://reactnative.dev/docs/accessibility
- **Flutter Accessibility**: https://flutter.dev/docs/development/accessibility-and-localization/accessibility

### Testing Tools
- **React Native Testing Library**: https://callstack.github.io/react-native-testing-library/
- **Detox (E2E Testing)**: https://github.com/wix/Detox
- **Accessibility Scanner**: Android accessibility testing
- **VoiceOver**: iOS accessibility testing

### Performance Monitoring
- **Flipper**: React Native debugging
- **Firebase Performance**: App performance monitoring
- **Sentry**: Error tracking and performance monitoring

---

*This comprehensive development prompt provides all necessary specifications, code examples, and guidelines for building a fully accessible mobile application for the Darbna platform. Follow the phased approach and checklist to ensure successful implementation of all features while maintaining the highest accessibility standards.*