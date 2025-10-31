describe('DemoQA – Completar y enviar formulario', () => {
  it('Llenar todos los campos y enviar correctamente', () => {
    cy.visit('https://demoqa.com/automation-practice-form');

    // Llenar información básica
    cy.get('#firstName').type('Juan');
    cy.get('#lastName').type('Pérez');
    cy.get('#userEmail').type('juan.perez@example.com');
    cy.get('label[for="gender-radio-1"]').click();
    cy.get('#userNumber').type('1234567890');

    // Fecha de nacimiento
    cy.get('#dateOfBirthInput').click();
    cy.get('.react-datepicker__year-select').select('1995');
    cy.get('.react-datepicker__month-select').select('June');
    cy.get('.react-datepicker__day--015').click();

    // Materias
    cy.get('#subjectsInput').type('Maths{enter}');

    // Pasatiempos
    cy.get('label[for="hobbies-checkbox-1"]').click();

    // Dirección
    cy.get('#currentAddress').type('123 Calle Principal, Ciudad de Guatemala');

    // Estado y Ciudad (usando force: true)
    cy.get('#state').click({ force: true });
    cy.get('#state input').type('NCR{enter}', { force: true });

    cy.get('#city').click({ force: true });
    cy.get('#city input').type('Delhi{enter}', { force: true });

    // Enviar
    cy.get('#submit').click({ force: true });

    // Verificar el modal de éxito
    cy.get('#example-modal-sizes-title-lg')
      .should('be.visible')
      .and('contain', 'Thanks for submitting the form');
  });
});
