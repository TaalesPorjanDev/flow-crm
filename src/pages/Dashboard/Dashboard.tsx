import { useClients } from '../../contexts/ClientsContext';
import { Button } from '../../components/ui/Button/Button';
import { StatusBadge } from '../../components/StatusBadge/StatusBadge';
import { useNavigate } from 'react-router-dom';
import styles from './Dashboard.module.css';
import { CheckCircle, Kanban, Target, Users, Zap } from 'lucide-react';

export function Dashboard() {
  const { clients } = useClients();
  const navigate = useNavigate();

  // Métricas de Volume
  const totalClients = clients.length;
  const activeClients = clients.filter((c) => c.status === 'active').length;
  const leadsCount = clients.filter((c) => c.status === 'lead').length;
  const inactiveClients = clients.filter((c) => c.status === 'inactive').length;
  const recentClients = clients.slice(0, 5);

  // Métricas Derivadas de Performance
  const conversionRate = totalClients > 0
    ? Math.round((activeClients / totalClients) * 100)
    : 0;

  const leadPercent = totalClients > 0 ? (leadsCount / totalClients) * 100 : 0;
  const activePercent = totalClients > 0 ? (activeClients / totalClients) * 100 : 0;
  const inactivePercent = totalClients > 0 ? (inactiveClients / totalClients) * 100 : 0;

  // Saudação Dinâmica
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Bom dia' : currentHour < 18 ? 'Boa tarde' : 'Boa noite';

  function getInitials(name: string) {
    return name
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .slice(0, 2)
      .join('');
  }

  return (
    <div className={styles.container}>
      
      <header className={styles.header}>
        <div className={styles.greetingGroup}>
          <div className={styles.liveBadge}>
            <span className={styles.liveDot} />
            Base Operacional Ativa
          </div>
          <h1 className={styles.title}>{greeting}, Gestor</h1>
          <p className={styles.subtitle}>Visão geral do pipeline de vendas e métricas de conversão</p>
        </div>

        <Button onClick={() => navigate('/clientes/novo')}>
          <Users size={20} />
          + Novo Cliente
        </Button>
      </header>

      {/* 2. Grid de Métricas com Hero Card */}
      <div className={styles.overviewGrid}>
        {/* Hero Card: Conversão */}
        <div className={`${styles.card} ${styles.heroCard}`}>
          <div className={styles.cardHeader}>
            <span className={styles.cardLabel}>Taxa de Conversão</span>
            <span className={styles.cardIcon}><Target size={20} /></span>
          </div>
          <div>
            <div className={styles.cardValue}>{conversionRate}%</div>
            <div className={styles.conversionBarContainer}>
              <div
                className={styles.conversionBarFill}
                style={{ width: `${conversionRate}%` }}
              />
            </div>
          </div>
          <span className={styles.cardFooter}>
            {activeClients} de {totalClients} convertidos
          </span>
        </div>

        
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardLabel}>Total de Clientes</span>
            <span className={styles.cardIcon}><Users size={20} /></span>
          </div>
          <div className={styles.cardValue}>{totalClients}</div>
          <span className={styles.cardFooter}>Base cadastrada</span>
        </div>

        {/* Card: Leads */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardLabel}>Leads em Aberto</span>
            <span className={styles.cardIcon}><Zap size={20} /></span>
          </div>
          <div className={styles.cardValue}>{leadsCount}</div>
          <span className={styles.cardFooter}>Oportunidades ativas</span>
        </div>

        {/* Card: Clientes Ativos */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardLabel}>Clientes Ativos</span>
            <span className={styles.cardIcon}><CheckCircle size={20} /></span>
          </div>
          <div className={styles.cardValue}>{activeClients}</div>
          <span className={styles.cardFooter}>Gerando receita</span>
        </div>
      </div>

      {/* 3. Distribuição do Funil (Pipeline Share Bar) */}
      <section className={styles.pipelineSection}>
        <div className={styles.pipelineHeader}>
          <h2 className={styles.sectionTitle}>Distribuição do Funil de Clientes</h2>
          <span className={styles.cardLabel}>{totalClients} no pipeline</span>
        </div>

        <div className={styles.pipelineBar}>
          {leadsCount > 0 && (
            <div
              className={`${styles.barSegment} ${styles.segmentLead}`}
              style={{ width: `${leadPercent}%` }}
              title={`Leads: ${leadsCount} (${Math.round(leadPercent)}%)`}
            />
          )}
          {activeClients > 0 && (
            <div
              className={`${styles.barSegment} ${styles.segmentActive}`}
              style={{ width: `${activePercent}%` }}
              title={`Ativos: ${activeClients} (${Math.round(activePercent)}%)`}
            />
          )}
          {inactiveClients > 0 && (
            <div
              className={`${styles.barSegment} ${styles.segmentInactive}`}
              style={{ width: `${inactivePercent}%` }}
              title={`Inativos: ${inactiveClients} (${Math.round(inactivePercent)}%)`}
            />
          )}
        </div>

        <div className={styles.pipelineLegend}>
          <div className={styles.legendItem}>
            <span className={styles.legendDot} style={{ backgroundColor: '#f59e0b' }} />
            <span>Leads ({leadsCount})</span>
          </div>
          <div className={styles.legendItem}>
            <span className={styles.legendDot} style={{ backgroundColor: '#10b981' }} />
            <span>Ativos ({activeClients})</span>
          </div>
          <div className={styles.legendItem}>
            <span className={styles.legendDot} style={{ backgroundColor: '#ef4444' }} />
            <span>Inativos ({inactiveClients})</span>
          </div>
        </div>
      </section>

      {/* 4. Grid Inferior: Clientes Recentes + Ações Rápidas */}
      <div className={styles.bottomGrid}>
        {/* Recentes */}
        <section className={styles.recentSection}>
          <div className={styles.header}>
            <h2 className={styles.sectionTitle}>Clientes Recentes</h2>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => navigate('/clientes')}
            >
              Ver Tabela Completa
            </Button>
          </div>

          <div className={styles.recentList}>
            {recentClients.length === 0 ? (
              <p className={styles.subtitle}>Nenhum cliente cadastrado ainda.</p>
            ) : (
              recentClients.map((client) => (
                <div key={client.id} className={styles.recentItem}>
                  <div className={styles.clientGroup}>
                    <div className={styles.avatar}>{getInitials(client.name)}</div>
                    <div className={styles.clientMeta}>
                      <span className={styles.clientName}>{client.name}</span>
                      <span className={styles.clientSub}>{client.company || client.email}</span>
                    </div>
                  </div>
                  <StatusBadge status={client.status} />
                </div>
              ))
            )}
          </div>
        </section>

        
        <aside className={styles.quickActionsPanel}>
          <h2 className={styles.sectionTitle}>Ações Rápidas</h2>
          <div className={styles.actionsList}>
            <button
              className={styles.actionCardBtn}
              onClick={() => navigate('/clientes/novo')}
            >
              <span className={styles.actionCardIcon}>➕</span>
              <div className={styles.actionCardText}>
                <span className={styles.actionCardTitle}>Cadastrar Cliente</span>
                <span className={styles.actionCardDesc}>Adicione lead ou cliente ativo</span>
              </div>
            </button>

            <button
              className={styles.actionCardBtn}
              onClick={() => navigate('/clientes')}
            >
              <span className={styles.actionCardIcon}><Kanban size={20} /></span>
              <div className={styles.actionCardText}>
                <span className={styles.actionCardTitle}>Pipeline Kanban</span>
                <span className={styles.actionCardDesc}>Mova leads pelas colunas</span>
              </div>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
