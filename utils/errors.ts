export function explainError(error: string): string {
  if (/IndentationError/.test(error)) return 'Indent the instructions inside if, for, while, and def with four spaces.'
  if (/SyntaxError/.test(error)) return 'Python could not read this instruction. Check quotes, parentheses, and the colon after a block header.'
  if (/NameError/.test(error)) return 'This name has no value yet. Check its spelling and assign it before using it.'
  if (/TypeError/.test(error)) return 'These value types do not work together here. Try int(), float(), or str() to convert a value.'
  if (/ValueError/.test(error)) return 'The value cannot be converted as requested. For a number, enter digits such as 25.'
  if (/ZeroDivisionError/.test(error)) return 'Division by zero is undefined. Choose a nonzero second number.'
  if (/IndexError/.test(error)) return 'That list position does not exist. The first index is 0; the last is len(list) - 1.'
  if (/EOFError/.test(error)) return 'No input remains. Add one predefined line for each input(), or use interactive input on an isolated server.'
  return 'Read the final line of the Python error, then check the indicated instruction.'
}
