import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { SendGreetingSimulator } from './adapter/send-greeting.simulator';

const simulator = new SendGreetingSimulator();
simulator.storeEntry({ firstName: 'Alice', lastName: 'Martin', email: 'alice@example.com' });
simulator.storeEntry({ firstName: 'Bob', lastName: 'Dupont', email: 'bob@example.com' });

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    { provide: SendGreetingSimulator, useValue: simulator }
  ]
};
