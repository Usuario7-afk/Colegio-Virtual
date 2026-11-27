import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import localeEsPe from '@angular/common/locales/es-PE';
import { LOCALE_ID, NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { App } from './app.component';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { cargaInterceptor } from './core/interceptors/carga.interceptor';
import { SharedModule } from './shared/shared.module';

registerLocaleData(localeEsPe, 'es-PE');

@NgModule({
  declarations: [App],
  imports: [BrowserModule, AppRoutingModule, SharedModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([cargaInterceptor, authInterceptor])),
    { provide: LOCALE_ID, useValue: 'es-PE' }
  ],
  bootstrap: [App]
})
export class AppModule {}
