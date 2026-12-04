import { useState } from 'react';
import type { FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '../../components/ui/Button/Button';
import { Input } from '../../components/ui/Input/Input';
import { dealSchema } from '../../types/schemas/deal.schema';
import type { DealStage } from '../../types/deal';
import styles from './Deals.module.css';
import { useClientStore } from '../../stores/useClientStore';
import { useDealsStore } from '../../stores/useDealStore';

const DEAL_STAGES: { id: DealStage; title: string; color: string }[] = [
  { id: 'prospecting', title: 'Prospecção', color: '#6366f1' },
  { id: 'proposal', title: 'Proposta', color: '#f59e0b' },
  { id: 'negotiation', title: 'Negociação', color: '#3b82f6' },
  { id: 'closed_won', title: 'Ganho', color: '#10b981' },
  { id: 'closed_lost', title: 'Perdido', color: '#ef4444' },
];

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function Deals() {
  const deals = useDealsStore((state) => state.deals);
  const addDeal = useDealsStore((state) => state.addDeal);
  const moveDealStage = useDealsStore((state) => state.moveDealStage);
  const deleteDeal = useDealsStore((state) => state.deleteDeal);
  const clients = useClientStore((state) => state.clients);
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [clientId, setClientId] = useState('');
  const [stage, setStage] = useState<DealStage>('prospecting');
  const [error, setError] = useState<string | null>(null);

  function handleCreateDeal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = dealSchema.safeParse({
      title,
      value: Number(value),
      stage,
      clientId,
    });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Revise os dados do negócio.');
      return;
    }

    addDeal(result.data);
    setTitle('');
    setValue('');
    setClientId('');
    setError(null);
  }

  function handleStageChange(dealId: string, selectedValue: string) {
    const selectedStage = DEAL_STAGES.find(
      (dealStage) => dealStage.id === selectedValue
    );
    if (selectedStage) {
      moveDealStage(dealId, selectedStage.id);
    }
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Pipeline de Negócios</h1>
          <p className={styles.subtitle}>
            Acompanhe oportunidades e seus valores em cada etapa do funil.
          </p>
        </div>
      </header>

      <section className={styles.createCard} aria-labelledby="create-deal-title">
        <h2 id="create-deal-title" className={styles.createTitle}>
          Novo negócio
        </h2>
        <form className={styles.createForm} onSubmit={handleCreateDeal}>
          <Input
            label="Título"
            placeholder="Ex.: Implantação Flow Pro"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />

          <Input
            label="Valor (R$)"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0,00"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            required
          />

          <label className={styles.field}>
            <span className={styles.label}>Cliente</span>
            <select
              className={styles.select}
              value={clientId}
              onChange={(event) => setClientId(event.target.value)}
              required
            >
              <option value="">Selecione um cliente</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.field}>
            <span className={styles.label}>Etapa</span>
            <select
              className={styles.select}
              value={stage}
              onChange={(event) => {
                const selectedStage = DEAL_STAGES.find(
                  (dealStage) => dealStage.id === event.target.value
                );
                if (selectedStage) {
                  setStage(selectedStage.id);
                }
              }}
            >
              {DEAL_STAGES.map((dealStage) => (
                <option key={dealStage.id} value={dealStage.id}>
                  {dealStage.title}
                </option>
              ))}
            </select>
          </label>

          <Button type="submit">+ Novo Negócio</Button>
          {error && (
            <p className={styles.errorBanner} role="alert">
              {error}
            </p>
          )}
        </form>
      </section>

      <section className={styles.board} aria-label="Pipeline de negócios">
        {DEAL_STAGES.map((dealStage) => {
          const columnDeals = deals.filter(
            (deal) => deal.stage === dealStage.id
          );
          const totalValue = columnDeals.reduce(
            (sum, deal) => sum + deal.value,
            0
          );

          return (
            <section
              className={styles.column}
              key={dealStage.id}
              aria-labelledby={`stage-${dealStage.id}`}
            >
              <header className={styles.columnHeader}>
                <div className={styles.columnTop}>
                  <h2 className={styles.columnTitle}>
                  <span
                    className={styles.columnDot}
                    data-color={dealStage.color}
                    aria-hidden="true"
                  />
                    <span id={`stage-${dealStage.id}`}>{dealStage.title}</span>
                  </h2>
                  <span className={styles.columnCount}>
                    {columnDeals.length}
                  </span>
                </div>
                <p className={styles.columnTotal}>
                  {formatCurrency(totalValue)}
                </p>
              </header>

              <div className={styles.cardList}>
                {columnDeals.length === 0 ? (
                  <p className={styles.emptyColumn}>Nenhum negócio nesta etapa.</p>
                ) : (
                  columnDeals.map((deal) => {
                    const clientName = clients.find(
                      (client) => client.id === deal.clientId
                    )?.name;

                    return (
                      <article className={styles.card} key={deal.id}>
                        <h3 className={styles.dealTitle}>{deal.title}</h3>
                        <p className={styles.dealClient}>
                          {clientName ?? 'Cliente não encontrado'}
                        </p>
                        <p className={styles.dealValue}>
                          {formatCurrency(deal.value)}
                        </p>
                        <footer className={styles.cardFooter}>
                          <select
                            className={styles.stageSelect}
                            aria-label={`Mover ${deal.title} para outra etapa`}
                            value={deal.stage}
                            onChange={(event) =>
                              handleStageChange(deal.id, event.target.value)
                            }
                          >
                            {DEAL_STAGES.map((option) => (
                              <option key={option.id} value={option.id}>
                                {option.title}
                              </option>
                            ))}
                          </select>
                          <Button
                            type="button"
                            size="sm"
                            variant="danger"
                            title={`Excluir ${deal.title}`}
                            aria-label={`Excluir negócio ${deal.title}`}
                            onClick={() => deleteDeal(deal.id)}
                          >
                            <Trash2 size={16} />
                          </Button>
                        </footer>
                      </article>
                    );
                  })
                )}
              </div>
            </section>
          );
        })}
      </section>
    </div>
  );
}
