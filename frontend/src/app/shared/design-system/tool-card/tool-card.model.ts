import { ThIconName } from '../icon/th-icon.component';

export type ToolCategory = 'developer' | 'image' | 'qr';

export type ToolTone = 'brand' | 'mint' | 'violet' | 'amber' | 'sky';

export interface ToolCardData {
  readonly slug: string;
  readonly titleKey: string;
  readonly descriptionKey: string;
  readonly categoryKey: string;
  readonly category: ToolCategory;
  readonly icon: ThIconName;
  readonly tone: ToolTone;
  readonly route: string | null;
}
