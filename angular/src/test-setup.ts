
import '@analogjs/vitest-angular/setup-zone';
import '@testing-library/jest-dom/vitest';

import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { getTestBed } from '@angular/core/testing';

getTestBed().initTestEnvironment(
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting()
);

// jsdom does not implement <dialog>.showModal()/close() yet, so components relying on
// the native modal dialog API would throw in tests. This minimal polyfill only toggles
// the `open` attribute, which is enough to expose the `dialog` role to testing-library
// queries. It does not emulate focus trapping, Escape handling or the top layer, which
// a real browser provides natively and should be checked manually (e.g. with a screen reader).
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    this.removeAttribute('open');
  };
}

