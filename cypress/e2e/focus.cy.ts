// E2E: the main flow of the app. Timer settings -> focus -> pause -> give up -> pet notice.
describe('Focus session', () => {
    beforeEach(() => {
        cy.skipLogin();
    });

    it('opens the timer settings and switches to Pomodoro', () => {
        cy.get('[aria-label*="Tap to change the timer settings"]').click();
        cy.contains('Timer setting').should('be.visible');
        cy.tapText('Pomodoro');
        cy.contains('Ask before switch').should('be.visible'); // only Pomodoro has breaks
        cy.tapText('Save');
        cy.contains('Timer setting').should('not.exist');
        cy.contains(/^pomodoro/).should('be.visible'); // the label above the timer
    });

    it('runs a session, hides the menu, and gives up with the pet notice', () => {
        // start: name the session
        cy.tapText('Focus');
        cy.get('[aria-label="Session name, optional"]').clear().type('math');
        cy.tapText('Save');

        // focus mode: the timer runs and the menu is hidden
        cy.contains('math').should('be.visible');
        cy.contains(/^Pause$/).should('be.visible');
        cy.get('[aria-label="Open menu"]').should('not.exist');

        // pause, then give up (it asks first)
        cy.tapText('Pause');
        cy.contains(/^Resume$/).should('be.visible');
        cy.tapText('Give Up');
        cy.contains('Give up this session?').should('be.visible');
        cy.get('[role="alert"]').contains(/^Give Up$/).click(); // the button in the dialog, not the one behind it

        // the sad-but-loving pet notice, then back to idle with the menu
        cy.tapText('OK');
        cy.contains(/^Focus$/).should('be.visible');
        cy.get('[aria-label="Open menu"]').should('be.visible');
    });

    it('lets you choose your companion by tapping the room', () => {
        cy.get('[aria-label*="Tap to choose your companion"]').click();
        cy.contains('perrito').click();
        cy.get('[aria-label*="Perrito\'s room"]').should('exist');
    });
});
