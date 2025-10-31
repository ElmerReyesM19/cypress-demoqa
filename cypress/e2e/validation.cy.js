describe('DemoQA – Validaciones de formulario', () => {
  it('Debe mostrar error si se deja el campo de teléfono vacío', () => {
    cy.visit('/automation-practice-form');
    cy.get('#submit').click({ force: true });

    cy.get('#userNumber').then(($el) => {
      expect($el[0].validationMessage).to.not.be.empty;
    });
  });

  it('Debe evitar enviar si el número de teléfono contiene letras', () => {
    cy.visit('/automation-practice-form');

    cy.get('#firstName').type('Ana');
    cy.get('#lastName').type('Gómez');
    cy.get('#userEmail').type('ana.gomez@example.com');
    cy.get('input[name="gender"][value="Female"]').check({ force: true });
    cy.get('#userNumber').type('ABC');

    
    cy.get('#submit').click({ force: true });
    cy.get('#example-modal-sizes-title-lg').should('not.exist');
  });
});
