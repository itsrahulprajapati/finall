/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface PolaroidPhoto {
  id: string;
  url: string;
  caption: string;
  date?: string;
}

export interface AppState {
  currentPage: PageId;
  musicEnabled: boolean;
  uploadedPhotos: PolaroidPhoto[];
}
