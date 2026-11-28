import { NgModule } from '@angular/core';
import { ServerModule } from '@angular/platform-server';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppModule } from './app.module';
import { AppComponent } from './app.component';
import { ServerHttpCacheInterceptor } from './server-http-cache.interceptor';

@NgModule({
  imports: [
    AppModule,
    ServerModule,
  ],
  providers: [
    // server only: cache slow external API responses (blog) between renders
    { provide: HTTP_INTERCEPTORS, useClass: ServerHttpCacheInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppServerModule {}
