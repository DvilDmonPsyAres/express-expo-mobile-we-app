// Función de validación básica
const validateInput = (username, email, password, confirmPassword) => {
  /*
        Username	Letras, números, _	Evita inyecciones en username
        Email	Letras, números, ., -, _ y @	Evita caracteres que rompan SQL
        Password	Letras, números y símbolos seguros	Reduce riesgo de inyección, pero aún permite contraseñas fuertes
        Todos	Validación de longitud	Evita entradas demasiado largas o cortas que podrían explotarse
    */
  // Username: solo letras, números y guion bajo
  if (username.length < 3 || username.length > 30) return "Username inválido";
  if (!/^[a-zA-Z0-9_]+$/.test(username))
    return "Username solo letras, números y _";

  // Email: solo letras, números, puntos, guiones y arroba
  if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email))
    return "Email inválido";

  // Password: longitud mínima y solo caracteres seguros
  if (password.length < 8) return "Password muy corta";
  if (!/^[a-zA-Z0-9!@#$%^&*()_+=\-{}\[\]:;<>,.?~]+$/.test(password))
    return "Password contiene caracteres no permitidos";

  // Confirm password
  if (password !== confirmPassword) return "Passwords + no coinciden";

  return null;
};

module.exports = validateInput;
