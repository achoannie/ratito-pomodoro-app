// E2E: Settings. Change the profile (name), the sound, the colour theme and the language.
describe('Settings', () => {
    beforeEach(() => {
        cy.skipLogin();
        cy.get('[aria-label="Open menu"]').click();
        cy.tapText('Settings');
        cy.contains('Settings').should('be.visible');
    });

    it('changes your name', () => {
        cy.get('[aria-label="edit name"]').click();
        cy.get('[aria-label="Your name"]').clear().type('Annie');
        cy.get('[aria-label="save"]').click();
        cy.get('[data-testid="profile-name"]').should('have.text', 'Annie');
    });

    it('does not accept an empty name', () => {
        cy.get('[aria-label="edit name"]').click();
        cy.get('[aria-label="Your name"]').clear();
        cy.get('[aria-label="save"]').click();
        cy.contains('Your name can’t be empty').scrollIntoView().should('be.visible');
    });

    it('switches the colour theme and remembers it', () => {
        cy.get('[data-testid="theme-night"]').click();
        cy.get('[data-testid="theme-night"]').should('have.attr', 'aria-checked', 'true');
        cy.window().then((win) => {
            expect(win.localStorage.getItem('ratito-theme')).to.contain('night');
        });
    });

    it('switches the app to Dutch and remembers it', () => {
        cy.get('[data-testid="lang-nl"]').click();
        cy.get('[data-testid="lang-nl"]').should('have.attr', 'aria-checked', 'true');
        cy.contains('Instellingen').scrollIntoView().should('be.visible');
        cy.contains('Geluidseffecten').scrollIntoView().should('be.visible');
        cy.document().its('documentElement.lang').should('eq', 'nl');
        cy.window().then((win) => {
            expect(win.localStorage.getItem('ratito-language')).to.contain('nl');
        });
    });

    it('turns the sound effects off', () => {
        cy.get('[aria-label="Sound effect"]').should('have.attr', 'aria-checked', 'true');
        cy.get('[aria-label="Sound effect"]').click();
        cy.get('[aria-label="Sound effect"]').should('have.attr', 'aria-checked', 'false');
    });
});
