import { clientApiClient } from './client';
import type { TermsListResponse } from './types';

export async function getActiveTerms(): Promise<TermsListResponse> {
  return clientApiClient<TermsListResponse>('/v1/terms/active');
}
