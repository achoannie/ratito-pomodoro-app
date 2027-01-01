import { test } from 'node:test';
import assert from 'node:assert/strict';
import { en } from './en';
import { nl } from './nl';

const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

test('nl has the same keys as en', () => {
    assert.deepEqual(Object.keys(nl).sort(), Object.keys(en).sort());
});

test('no Dutch text is empty', () => {
    for (const [key, text] of Object.entries(nl)) assert.ok(text.trim().length > 0, key);
});

test('Dutch texts keep the same {placeholders}', () => {
    for (const key of Object.keys(en) as (keyof typeof en)[]) {
        assert.deepEqual(placeholders(nl[key]), placeholders(en[key]), key);
    }
});