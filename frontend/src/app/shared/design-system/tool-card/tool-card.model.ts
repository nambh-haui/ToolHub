import { ThIconName } from '../icon/th-icon.component';

export type ToolCategory = 'Công cụ lập trình' | 'Công cụ ảnh' | 'QR & Barcode';

export type ToolTone = 'brand' | 'mint' | 'violet' | 'amber' | 'sky';

export interface ToolCardData {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly category: ToolCategory;
  readonly icon: ThIconName;
  readonly tone: ToolTone;
  readonly route: string | null;
}
