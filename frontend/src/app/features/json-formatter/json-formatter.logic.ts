export interface JsonFormatSuccess {
  readonly success: true;
  readonly value: string;
}

export interface JsonFormatFailure {
  readonly success: false;
  readonly kind: 'empty' | 'invalid';
  readonly message: string;
  readonly line?: number;
  readonly column?: number;
}

export type JsonFormatResult = JsonFormatSuccess | JsonFormatFailure;

export function formatJson(source: string, indent: number, compact = false): JsonFormatResult {
  if (!source.trim()) {
    return {
      success: false,
      kind: 'empty',
      message: 'Hãy nhập JSON để bắt đầu.',
    };
  }

  try {
    const parsed: unknown = JSON.parse(source);
    return {
      success: true,
      value: JSON.stringify(parsed, null, compact ? undefined : indent) ?? '',
    };
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'Nội dung không đúng định dạng JSON.';
    const position = detail.match(/position\s+(\d+)/i);

    if (position?.[1]) {
      const offset = Number(position[1]);
      const precedingText = source.slice(0, offset);
      const line = precedingText.split('\n').length;
      const lastLineBreak = precedingText.lastIndexOf('\n');

      return {
        success: false,
        kind: 'invalid',
        message: detail,
        line,
        column: offset - lastLineBreak,
      };
    }

    return {
      success: false,
      kind: 'invalid',
      message: detail,
    };
  }
}
