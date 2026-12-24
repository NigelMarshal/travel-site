import { beforeEach, expect, test } from 'vitest';
import html from '../../index.html?raw';
import MobileMenu from './modules/MobileMenu';
import Modal from './modules/Modal';

// Only the page itself: the test starts the scripts it needs.
const page = html.match(/<body>([\s\S]*)<\/body>/)[1].replace(/<script.*<\/script>/g, '');
const find = selector => document.querySelector(selector);

beforeEach(() => {
  document.body.innerHTML = page;
  new MobileMenu();
  new Modal();
});

test('the menu button opens and closes the phone menu and says so', () => {
  const button = find('button.site-header__menu-icon');
  const menu = find('.site-header__menu-content');
  expect(button.getAttribute('aria-expanded')).toBe('false');

  button.click();
  expect(menu.classList.contains('site-header__menu-content--is-visible')).toBe(true);
  expect(button.getAttribute('aria-expanded')).toBe('true');

  button.click();
  expect(menu.classList.contains('site-header__menu-content--is-visible')).toBe(false);
  expect(button.getAttribute('aria-expanded')).toBe('false');
});

test('Esc closes the phone menu and puts focus on its button', () => {
  const button = find('button.site-header__menu-icon');
  button.click();
  find('#features-link').focus();
  find('#features-link').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  expect(button.getAttribute('aria-expanded')).toBe('false');
  expect(document.activeElement).toBe(button);
});

test('each "Get in Touch" or "Get Started" button opens the popup, its X closes it', () => {
  const popup = find('dialog.modal');
  const openers = document.querySelectorAll('button.open-modal');
  expect(openers).toHaveLength(3);
  for (const opener of openers) {
    opener.click();
    expect(popup.open).toBe(true);
    find('button.modal__close').click();
    expect(popup.open).toBe(false);
  }
});

test('no link on the page leads nowhere', () => {
  const targets = [...document.querySelectorAll('a')].map(link => link.getAttribute('href'));
  expect(targets).toHaveLength(3);
  for (const target of targets) expect(find(target)).not.toBeNull();
});

test('the phone menu closes after a choice of section', () => {
  const button = find('button.site-header__menu-icon');
  button.click();
  find('#features-link').click();
  expect(button.getAttribute('aria-expanded')).toBe('false');
});
