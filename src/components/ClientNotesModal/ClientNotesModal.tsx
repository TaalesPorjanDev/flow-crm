import { useEffect, useState, type SubmitEvent } from 'react';
import { useClientStore } from '../../stores/useClientStore';
import type { Client } from '../../types/client';
import { clientNoteSchema } from '../../types/schemas/client.schema';
import styles from './ClientNotesModal.module.css';
import { Button } from '../ui/Button/Button';

interface ClientNotesModalProps {
  client: Client | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ClientNotesModal({
  client,
  isOpen,
  onClose,
}: ClientNotesModalProps) {
  const addClientNote = useClientStore((s) => s.addClientNote);
  const [noteText, setNoteText] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleKey(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      return onClose();
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !client) return null;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    if (!client) return;
    event.preventDefault();
    const result = clientNoteSchema.safeParse({ content: noteText });
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    addClientNote(client.id, result.data.content);
    setNoteText('');
    setError(null);
  }
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <div className={styles.titleGroup}>
            <h2 className={styles.title}>Anotações</h2>
            <p className={styles.subtitle}>{client.name}</p>

          </div>

          <button type="button" className={styles.closeButton} onClick={onClose}>
            X
          </button>
        </header>
        <div className={styles.body}>
          <form className={styles.noteForm} onSubmit={handleSubmit}>
            <textarea
              className={styles.textarea}
              value={noteText}
              onChange={(event) => setNoteText(event.target.value)}
              placeholder="Digite sua anotação aqui..."
            />
            {error && <span className={styles.errorText}>{error}</span>}
            <div className={styles.formFooter}>
              <Button type="submit">Salvar Anotação</Button>
            </div>
          </form>

          <div className={styles.timelineSection}>
            <h3 className={styles.sectionTitle}>Histórico</h3>
            {(client.notes || []).length === 0 ? (
              <div className={styles.emptyState}>
                Nenhuma anotação registrada ainda.
              </div>
            ) : (
              <div className={styles.timeline}>
                {(client.notes || []).map((note) => (
                  <div
                    key={note.id}
                    className={styles.timelineItem}
                  >
                    <span className={styles.timelineDot} />
                    <span className={styles.timelineDate}>
                      {new Date(note.createdAt).toLocaleString('pt-BR')}
                    </span>
                    <p className={styles.timelineContent}>{note.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
