import {describe,it,expect} from 'vitest'
import {explainError} from '../utils/errors'
describe('beginner error guidance',()=>{
 it.each(['SyntaxError','IndentationError','TypeError','ValueError','NameError','ZeroDivisionError','IndexError','EOFError'])('explains %s',kind=>{expect(explainError(kind)).not.toContain('Read the final line');expect(explainError(kind).length).toBeGreaterThan(30)})
 it('retains guidance for unexpected errors',()=>expect(explainError('CustomError')).toContain('final line'))
})
