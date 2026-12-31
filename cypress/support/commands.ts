/// <reference types="cypress" />

declare global {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace Cypress {
        interface Chainable {
            /** Open the app and tap through the splash screen (shows once per launch). */
            enterApp(): Chainable<void>;
            /** Enter the app with the dev "skip login" button (no Supabase needed). */
            skipLogin(): Chainable<void>;
            /** Click the element with this exact visible text. */
            tapText(text: string): Chainable<void>;
        }
    }
}

Cypress.Commands.add('enterApp', () => {
    cy.clearLocalStorage(); // fresh start: no remembered pet, theme or progress
    cy.visit('/');
    cy.url().should('include', '/splash');
    cy.get('body').click(200, 300); // the whole splash is one button
    cy.url().should('include', '/login');
});

Cypress.Commands.add('skipLogin', () => {
    cy.enterApp();
    cy.contains('Skip login step for demo').click();
    cy.contains(/^Focus$/).should('be.visible');
});

Cypress.Commands.add('tapText', (text: string) => {
    cy.contains(new RegExp(`^${text}$`)).click();
});

export {};
