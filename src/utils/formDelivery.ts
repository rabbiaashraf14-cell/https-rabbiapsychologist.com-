const FORMSUBMIT_ENDPOINT_B64 = 'aHR0cHM6Ly9mb3Jtc3VibWl0LmNvL2FqYXgvcHN5Y2hvbG9naXN0cmFiYmlhQGdtYWlsLmNvbQ==';

function decodeEndpoint(encoded: string): string {
  if (typeof window !== 'undefined' && typeof window.atob === 'function') {
    return window.atob(encoded);
  }
  return Buffer.from(encoded, 'base64').toString('utf8');
}

export interface IntakeSubmissionResult {
  ok: boolean;
}

/**
 * Submit website inquiry, consultation, or institutional RFP forms without exposing email addresses in HTML/UI.
 */
export async function submitIntakeForm(payload: Record<string, unknown>): Promise<IntakeSubmissionResult> {
  const endpoint = decodeEndpoint(FORMSUBMIT_ENDPOINT_B64);
  const normalizedPayload: Record<string, unknown> = {
    _template: 'table',
    _captcha: 'false',
    ...payload,
  };
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(normalizedPayload),
  });

  let data: Record<string, unknown> = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  return {
    ok: response.ok || data.success === 'true' || data.success === true,
  };
}
