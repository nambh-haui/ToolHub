import { describe, expect, it } from 'vitest';
import { formatJson } from './json-formatter.logic';

describe('formatJson', () => {
  it('formats valid JSON with the selected indentation', () => {
    expect(formatJson('{"name":"ToolHub","active":true}', 2)).toEqual({
      success: true,
      value: '{\n  "name": "ToolHub",\n  "active": true\n}',
    });
  });

  it('compacts JSON without changing Unicode text', () => {
    expect(formatJson('{"greeting":"Xin chào 👋"}', 2, true)).toEqual({
      success: true,
      value: '{"greeting":"Xin chào 👋"}',
    });
  });

  it('returns a useful message for empty input', () => {
    expect(formatJson('  ', 2)).toEqual({
      success: false,
      kind: 'empty',
      message: 'Hãy nhập JSON để bắt đầu.',
    });
  });

  it('includes line and column when the parser reports a position', () => {
    const result = formatJson('{\n  name}', 2);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.line).toBe(2);
      expect(result.column).toBe(3);
    }
  });
});
