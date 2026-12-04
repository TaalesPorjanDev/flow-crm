import { useNavigate } from 'react-router-dom';
import { useClientStore } from '../../stores/useClientStore';
import { useNotification } from '../../contexts/NotificationContext';
import type { Client, ClientStatus } from '../../types/client';
import styles from './KanbanBoard.module.css';
import { Mail, MessageSquare, Pencil, Phone, Trash2 } from 'lucide-react';

interface KanbanBoardProps {
  clients: Client[];
  onOpenNotes: (client: Client) => void;
}

const COLUMNS: { id: ClientStatus; title: string; dotColor: string }[] = [
  { id: 'lead', title: 'Leads em Prospecção', dotColor: '#f59e0b' },
  { id: 'active', title: 'Clientes Ativos', dotColor: '#10b981' },
  { id: 'inactive', title: 'Inativos', dotColor: '#ef4444' },
];

export function KanbanBoard({ clients, onOpenNotes }: KanbanBoardProps) {
  const navigate = useNavigate();
  const updateClient = useClientStore((state) => state.updateClient);
  const deleteClient = useClientStore((state) => state.deleteClient);
  const { showNotification } = useNotification();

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
      {COLUMNS.map((column) => {
        const columnClients = clients.filter((c) => c.status === column.id);

        return (
          <div key={column.id} className={styles.column}>
            <div className={styles.columnHeader}>
              <span className={styles.columnTitle}>
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    backgroundColor: column.dotColor,
                    display: 'inline-block',
                  }}
                />
                {column.title}
              </span>
              <span className={styles.columnBadge}>{columnClients.length}</span>
            </div>

            <div className={styles.cardList}>
              {columnClients.length === 0 ? (
                <div className={styles.emptyColumn}>Nenhum cliente nesta etapa</div>
              ) : (
                columnClients.map((client) => (
                  <div key={client.id} className={styles.card}>
                    <div className={styles.cardHeader}>
                      <div className={styles.cardClientInfo}>
                        <div className={styles.cardAvatar}>{getInitials(client.name)}</div>
                        <div>
                          <div className={styles.clientName}>{client.name}</div>
                          <div className={styles.company}>
                            {client.company || 'Empresa não informada'}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={styles.contactInfo}>
                      <div className={styles.contactRow}>
                        <span><Mail size={20} /></span>
                        <span>{client.email}</span>
                      </div>
                      <div className={styles.contactRow}>
                        <span><Phone size={20} /></span>
                        <span>{client.phone}</span>
                      </div>
                    </div>

                    <div className={styles.cardFooter}>
                      <select
                        className={styles.moveSelect}
                        value={client.status}
                        onChange={(event) => {
                          updateClient(client.id, {
                            ...client,
                            status: event.target.value as ClientStatus,
                          });
                          showNotification('Status do cliente atualizado com sucesso.');
                        }}
                      >
                        <option value="lead">Mover p/ Lead</option>
                        <option value="active">Mover p/ Ativo</option>
                        <option value="inactive">Mover p/ Inativo</option>
                      </select>

                      <div className={styles.cardActions}>
                        <button
                          type="button"
                          className={styles.iconBtn}
                          onClick={() => onOpenNotes(client)}
                          title="Anotações"
                        >
                          <MessageSquare size={20} />
                        </button>
                        <button
                          type="button"
                          className={styles.iconBtn}
                          onClick={() => navigate(`/clientes/${client.id}/editar`)}
                          title="Editar"
                        >
                          <Pencil size={20} />
                        </button>
                        <button
                          type="button"
                          className={`${styles.iconBtn} ${styles.iconDelete}`}
                          onClick={() => {
                            if (window.confirm(`Excluir ${client.name}?`)) {
                              deleteClient(client.id);
                              showNotification('Cliente excluído com sucesso.', 'destructive');
                            }
                          }}
                          title="Excluir"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
