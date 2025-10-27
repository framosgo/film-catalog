import '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { expect } from 'vitest'
import * as jestDomMatchers from '@testing-library/jest-dom/matchers'

expect.extend(jestDomMatchers)
