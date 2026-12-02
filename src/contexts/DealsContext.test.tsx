import { beforeEach, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { DealsProvider, useDeals } from './DealsContext';
import { INITIAL_DEALS } from '../mocks/deals.mock';

function DealSnapshot() {
  const { deals } = useDeals();
  return (
    <div data-testid="deal-snapshot">
      {deals.map((deal) => `${deal.clientId}:${deal.stage}`).join(',')}
    </div>
  );
}

beforeEach(() => {
  localStorage.clear();
});

it('migrates the legacy mock client reference in saved deals', async () => {
  const legacyDeals = INITIAL_DEALS.map((deal) => ({
    ...deal,
    clientId: `client-${deal.id}`,
    stage: 'proposal' as const,
  }));
  localStorage.setItem('flow-crm:deals', JSON.stringify(legacyDeals));

  render(
    <DealsProvider>
      <DealSnapshot />
    </DealsProvider>
  );

  expect(screen.getByTestId('deal-snapshot')).toHaveTextContent('1:proposal');
  await waitFor(() => {
    expect(localStorage.getItem('flow-crm:deals')).toContain('"clientId":"1"');
  });
});
