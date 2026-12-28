// jest-dom adds custom matchers for asserting on DOM nodes.
import '@testing-library/jest-dom';

import { TextEncoder, TextDecoder } from 'util';
Object.assign(global, { TextEncoder, TextDecoder });
