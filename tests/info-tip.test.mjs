import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Input, Select, Textarea, TimeInput, ComboBox, DatePicker, DateRangePicker, MultiSelect, InfoTip, FieldLabel } from '../dist/index.js';

const date = new Date(2026, 8, 16);
const noop = () => {};
const cases = [
    ['Input', Input, { value: '1', onChange: noop }],
    ['Select', Select, { value: 'a', options: [{ value: 'a', label: 'A' }] }],
    ['Textarea', Textarea, { value: 'x', onChange: noop }],
    ['TimeInput', TimeInput, { value: '10:00', onChange: noop }],
    ['ComboBox', ComboBox, { value: { value: '1', label: 'Maria' }, options: [], onChange: noop }],
    ['DatePicker', DatePicker, { value: date }],
    ['DateRangePicker', DateRangePicker, { value: { from: date, to: date }, displayLabel: 'Hoje' }],
    ['MultiSelect', MultiSelect, { value: [], options: [], onChange: noop }],
];
const INFO_BUTTON = /<button[^>]*aria-label="Mais informações"/;

for (const [name, Component, props] of cases) {
    test(`${name}: info põe o "i" ao lado do rótulo e trunca; sem info nada muda`, () => {
        const plain = renderToStaticMarkup(createElement(Component, { ...props, label: 'Rótulo' }));
        const withInfo = renderToStaticMarkup(createElement(Component, { ...props, label: 'Rótulo', info: 'Explicação' }));
        assert.doesNotMatch(plain, INFO_BUTTON);
        assert.doesNotMatch(plain, /truncate text-\[12px\] font-semibold/);
        assert.match(withInfo, INFO_BUTTON);
        assert.match(withInfo, /title="Rótulo"[^>]*class="[^"]*truncate/);
        assert.doesNotMatch(withInfo, /\sinfo=/, 'não vaza a prop pro DOM');
    });
}

test('info sem rótulo não desenha nada extra', () => {
    const html = renderToStaticMarkup(createElement(Input, { value: '1', onChange: noop, info: 'Explicação' }));
    assert.doesNotMatch(html, INFO_BUTTON);
});

test('InfoTip é botão acessível pelo teclado com nome customizável', () => {
    const html = renderToStaticMarkup(createElement(InfoTip, { label: 'Sobre o FCP' }, 'Fundo de Combate à Pobreza'));
    assert.match(html, /<button[^>]*type="button"[^>]*aria-label="Sobre o FCP"/);
});

test('FieldLabel associa o label ao campo só quando é <label>', () => {
    assert.match(renderToStaticMarkup(createElement(FieldLabel, { label: 'Nome', htmlFor: 'f1' })), /<label for="f1"/);
    assert.doesNotMatch(renderToStaticMarkup(createElement(FieldLabel, { label: 'Nome', htmlFor: 'f1', as: 'span' })), /for=/);
});
