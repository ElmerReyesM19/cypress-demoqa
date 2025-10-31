// Archivo de soporte requerido por Cypress
Cypress.on('uncaught:exception', (err, runnable) => {
  // ignorar errores de scripts de terceros
  return false;
});
