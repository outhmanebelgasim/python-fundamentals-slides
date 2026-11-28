export function explainError(error: string): string {
  if (/IndentationError/.test(error)) {
    return 'Décalez de quatre espaces les instructions à l’intérieur de if, for, while ou def.'
  }

  if (/SyntaxError/.test(error)) {
    return 'Python ne peut pas lire cette instruction. Vérifiez les guillemets, les parenthèses et les deux-points en fin de bloc.'
  }

  if (/NameError/.test(error)) {
    return 'Ce nom n’a pas encore de valeur. Vérifiez son orthographe et affectez-lui une valeur avant de l’utiliser.'
  }

  if (/TypeError/.test(error)) {
    return 'Ces types de valeurs ne se combinent pas ici. Convertissez la valeur avec int(), float() ou str().'
  }

  if (/ValueError/.test(error)) {
    return 'Cette valeur ne peut pas être convertie comme demandé. Pour un nombre, saisissez par exemple 25.'
  }

  if (/ZeroDivisionError/.test(error)) {
    return 'La division par zéro est impossible. Choisissez un deuxième nombre différent de zéro.'
  }

  if (/IndexError/.test(error)) {
    return 'Cette position n’existe pas dans la liste. Le premier indice est 0 ; le dernier est len(liste) - 1.'
  }

  if (/EOFError/.test(error)) {
    return 'Il ne reste aucune réponse. Prévoyez une ligne par input(), ou utilisez la saisie interactive sur un serveur isolé.'
  }

  return 'Lisez la dernière ligne de l’erreur Python et vérifiez l’instruction indiquée.'
}
