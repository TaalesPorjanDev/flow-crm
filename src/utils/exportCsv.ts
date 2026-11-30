import type { Client } from "../types/client";

export function exportCsv(clients: Client[]){
    if (clients.length === 0) {
        alert("Não há clientes para exportar.");
        return;
    }

    const headers = ['Nome', 'E-mail', 'Telefone', 'Status', 'Empresa', 'Cadastrado em']

    const rows = clients.map((client) => {
        return [
            `"${client.name}"`,
            `"${client.email}"`,
            `"${client.phone}"`,
            `"${client.status}"`,
            `"${client.company || ''}"`,
            `"${new Date(client.createdAt).toLocaleDateString('pt-BR')}"`,
        ].join(';');
    });

    const csvContent = [headers.join(';'), ...rows].join('\n');

    const blob = new Blob(['\uFEFF' + csvContent], {type: 'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'clients.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url)
}