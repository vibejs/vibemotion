// @vitest-environment node
import { createApp } from '@usevibejs/ui';
import { renderToString } from '@usevibejs/ui/server';
import { expect, it } from 'vitest';
import ServerPage from './fixtures/ServerPage.vibe';

it('renders present content on the server', () => {
  expect(renderToString(createApp(ServerPage))).toMatch(/>a<.*>b<.*>Inside</s);
});
