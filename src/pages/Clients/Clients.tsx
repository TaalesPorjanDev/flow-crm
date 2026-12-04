import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Clients.module.css';
import {Download, Table, Kanban, MessageSquare, Users} from 'lucide-react';
import { useClientStore } from '../../stores/useClientStore';
import { useNotification } from '../../contexts/NotificationContext';
import { Button } from '../../components/ui/Button/Button';
import { Input } from '../../components/ui/Input/Input';
import { StatusBadge } from '../../components/StatusBadge/StatusBadge';
import { KanbanBoard } from '../../components/KanbanBoard/KanbanBoard';
import { ClientNotesModal } from '../../components/ClientNotesModal/ClientNotesModal';
import { exportCsv } from '../../utils/exportCsv';
import type { Client } from '../../types/client';

type StatusFilterType = 'all' | 'lead' | 'active' | 'inactive';

export function Clients() {
  const clients = useClientStore((state) => state.clients);
  const deleteClient = useClientStore((state) => state.deleteClient);
  const { showNotification } = useNotification();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilterType>('all');
  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table');
  const [selectedClientForNotes, setSelectedClientForNotes] =
    useState<Client | null>(null);

  const navigate = useNavigate();
  const clientForNotes = selectedClientForNotes
    ? clients.find((client) => client.id === selectedClientForNotes.id) ??
      selectedClientForNotes
    : null;

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const matchesSearch =
        !search ||
        client.name.toLowerCase().includes(search.toLowerCase()) ||
        client.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === 'all' || client.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [clients, search, statusFilter]);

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
        <div>
          <h1 className={styles.title}>Clientes & Leads</h1>
          <p className={styles.subtitle}>
            Gerenciamento centralizado da base de contatos e prospecção
          </p>
        </div>

        <div className={styles.headerActions}>
          <Button
            variant="secondary"
            onClick={() => exportCsv(filteredClients)}
          >
            <Download size={20} />
            Exportar CSV
          </Button>

          <Button onClick={() => navigate('/clientes/novo')}>
            <Users size={20} />
            Novo Cliente
          </Button>
        </div>
      </header>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Input
            placeholder="Buscar por nome ou e-mail..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className={styles.filterSelect}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as StatusFilterType)}
        >
          <option value="all">Todos os Status</option>
          <option value="lead">Leads</option>
          <option value="active">Ativos</option>
          <option value="inactive">Inativos</option>
        </select>

        <div className={styles.viewToggle}>
          <Button
            size="sm"
            variant={viewMode === 'table' ? 'primary' : 'secondary'}
            onClick={() => setViewMode('table')}
          >
            <Table size={20} />
            Tabela
          </Button>
          <Button
            size="sm"
            variant={viewMode === 'kanban' ? 'primary' : 'secondary'}
            onClick={() => setViewMode('kanban')}
          >
            <Kanban size={20} />
            Kanban
          </Button>
        </div>
      </div>

      {viewMode === 'table' ? (
        <div className={styles.tableContainer}>
          {filteredClients.length === 0 ? (
            <div className={styles.emptyState}>
              <span className={styles.emptyStateTitle}>Nenhum cliente encontrado</span>
              <p>Tente ajustar os termos de busca ou o filtro de status selecionado.</p>
            </div>
          ) : (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Empresa</th>
                  <th>Status</th>
                  <th>Cadastrado em</th>
                  <th>Ações</th>
                </tr>
              </thead>

              <tbody>
                {filteredClients.map((client) => (
                  <tr key={client.id}>
                    <td>
                      <div className={styles.clientCell}>
                        <div className={styles.avatar}>{getInitials(client.name)}</div>
                        <div>
                          <div className={styles.clientName}>{client.name}</div>
                          <div className={styles.clientEmail}>{client.email}</div>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className={styles.companyBadge}>{client.company || '—'}</span>
                    </td>

                    <td>
                      <StatusBadge status={client.status} />
                    </td>

                    <td>
                      <span className={styles.dateText}>
                        {new Date(client.createdAt).toLocaleDateString('pt-BR')}
                      </span>
                    </td>

                    <td>
                      <div className={styles.actions}>
                        <Button
                          type="button"
                          size="sm"
                          variant="secondary"
                          title="Anotações"
                          aria-label={`Abrir anotações de ${client.name}`}
                          onClick={() => setSelectedClientForNotes(client)}
                        >
                          <MessageSquare size={20} />
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => navigate(`/clientes/${client.id}/editar`)}
                        >
                          Editar
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => {
                            if (window.confirm(`Deseja realmente excluir o cliente ${client.name}?`)) {
                              deleteClient(client.id);
                              showNotification('Cliente excluído com sucesso.', 'destructive');
                            }
                          }}
                        >
                          Excluir
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ) : (
        <KanbanBoard
          clients={filteredClients}
          onOpenNotes={(client) => setSelectedClientForNotes(client)}
        />
      )}

      <ClientNotesModal
        client={clientForNotes}
        isOpen={!!selectedClientForNotes}
        onClose={() => setSelectedClientForNotes(null)}
      />
    </div>
  );
}
