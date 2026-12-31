// E2E: logging in. The demo account is the one in the README.
describe('Login', () => {
    beforeEach(() => {
        cy.enterApp();
    });

    it('shows the login form', () => {
        cy.get('[data-testid="email-input"]').should('be.visible');
        cy.get('[data-testid="password-input"]').should('be.visible');
        cy.get('[data-testid="login-button"]').should('be.visible');
    });

    it('shows an error with a wrong password', () => {
        cy.get('[data-testid="email-input"]').type('demo@ratito.app');
        cy.get('[data-testid="password-input"]').type('not-the-password');
        cy.get('[data-testid="login-button"]').click();
        cy.contains('Login failed. Check your credentials.').should('be.visible');
        cy.url().should('include', '/login');
    });

    it('logs in with the demo account and lands on the focus page', () => {
        cy.get('[data-testid="email-input"]').type('demo@ratito.app');
        cy.get('[data-testid="password-input"]').type('i-love-pompompurin');
        cy.get('[data-testid="login-button"]').click();
        cy.contains(/^Focus$/, { timeout: 15000 }).should('be.visible');
        cy.get('[aria-label="Open menu"]').should('be.visible');
    });
});
