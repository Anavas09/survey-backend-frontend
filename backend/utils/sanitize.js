// Función utilitaria para sanitizar entradas
exports.sanitizeInput = (input) => {
  return String(input).replace(/[<>"']/g, '');
};
