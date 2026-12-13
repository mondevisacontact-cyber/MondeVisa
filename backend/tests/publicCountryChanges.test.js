import test from 'node:test';
import assert from 'node:assert/strict';
import {
  didPublicCountryChange,
  shouldRegenerateAfterCountryCreate,
  shouldRegenerateAfterCountryDelete,
} from '../services/publicCountryChanges.js';

const activeCountry = overrides => ({
  _id: 'country-1',
  isActive: true,
  countryCode: 'GB',
  countryName: 'United Kingdom',
  region: 'Europe',
  flag: '🇬🇧',
  image: 'https://example.com/uk.jpg',
  description: 'A public country description.',
  overview: 'A public country overview.',
  availableVisaTypes: ['Tourist'],
  generalRequirements: ['Valid passport'],
  ...overrides,
});

test('active country creation and deletion regenerate public pages', () => {
  assert.equal(shouldRegenerateAfterCountryCreate(activeCountry()), true);
  assert.equal(shouldRegenerateAfterCountryDelete(activeCountry()), true);
});

test('inactive country creation and deletion do not regenerate public pages', () => {
  assert.equal(shouldRegenerateAfterCountryCreate(activeCountry({ isActive: false })), false);
  assert.equal(shouldRegenerateAfterCountryDelete(activeCountry({ isActive: false })), false);
});

test('no-op active country update does not regenerate public pages', () => {
  const before = activeCountry();
  assert.equal(didPublicCountryChange(before, { ...before }), false);
});

test('each public rendered or SEO field change regenerates active country pages', () => {
  for (const [field, value] of Object.entries({
    countryCode: 'UK',
    countryName: 'Britain',
    region: 'Western Europe',
    flag: '🏴',
    image: 'https://example.com/uk-new.jpg',
    description: 'Updated public description.',
    overview: 'Updated public overview.',
  })) {
    assert.equal(didPublicCountryChange(activeCountry(), activeCountry({ [field]: value })), true, field);
  }
});

test('changes to fields absent from prerendered pages do not regenerate', () => {
  const before = activeCountry();
  const after = activeCountry({ availableVisaTypes: ['Student'], generalRequirements: ['Different text'] });
  assert.equal(didPublicCountryChange(before, after), false);
});

test('edits to countries that remain inactive do not regenerate', () => {
  const before = activeCountry({ isActive: false });
  const after = activeCountry({ isActive: false, countryName: 'Updated name', image: 'new-image.jpg' });
  assert.equal(didPublicCountryChange(before, after), false);
});

test('activation and deactivation regenerate because public membership changes', () => {
  assert.equal(didPublicCountryChange(activeCountry({ isActive: false }), activeCountry()), true);
  assert.equal(didPublicCountryChange(activeCountry(), activeCountry({ isActive: false })), true);
});

test('missing before or after snapshot does not trigger a rebuild', () => {
  assert.equal(didPublicCountryChange(null, activeCountry()), false);
  assert.equal(didPublicCountryChange(activeCountry(), null), false);
});
