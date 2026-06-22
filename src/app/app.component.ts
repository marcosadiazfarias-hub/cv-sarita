import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  // Dados extraídos do currículo
  cv = {
    nome: 'SARITA MACEDO DE OLIVEIRA',
    contato: {
      local: 'Palhoça - SC',
      telefone: '(48) 98803-8545',
      email: 'saritamacedo1988@gmail.com',
    },
    resumo:
      'Profissional graduada em Ciências Contábeis com sólida trajetória nas áreas fiscal e contábil. Expertise no atendimento a empresas enquadradas nos regimes de Simples Nacional, Lucro Presumido e Lucro Real. Ampla vivência em rotinas de apuração de tributos diretos e indiretos, entrega de obrigações acessórias, análise de dados e consultoria orientada ao cliente, garantindo a conformidade e a eficiência tributária.',
    competencias: [
      {
        titulo: 'Tributação',
        descricao: 'Apuração e cálculo de ICMS, ISS, PIS, COFINS, IRPJ e CSLL.',
      },
      {
        titulo: 'Obrigações Acessórias',
        descricao: 'Fechamento e transmissão de SPED, DCTFWeb e EFD-Reinf.',
      },
      {
        titulo: 'Rotinas Fiscais e Contábeis',
        descricao:
          'Análise de dados, conciliações, emissão de NFs e aplicação prática da legislação fiscal e tributária vigente.',
      },
    ],
    experiencias: [
      {
        empresa: 'Feltrin Contabilidade',
        cargo: 'Analista Fiscal',
        periodo: 'Junho/2025 – Março/2026',
        atividades: [
          'Gestão integral de uma carteira composta por 52 empresas, assegurando a conformidade das rotinas diárias.',
          'Responsabilidade direta pela apuração de tributos e pela correta entrega das obrigações acessórias dos clientes.',
        ],
      },
      {
        empresa: 'Consultoria (Autônoma)',
        cargo: 'Consultora Fiscal',
        periodo: 'Janeiro/2025 – Junho/2025',
        atividades: [
          'Prestação de serviços consultivos envolvendo lançamentos fiscais, rotinas de apuração de impostos e estruturação de SPED.',
        ],
      },
      {
        empresa: 'Secretaria de Educação SC',
        cargo: 'Professora',
        periodo: 'Julho/2024 – Dezembro/2024',
        atividades: [
          'Atuação na área educacional, ministrando aulas e desenvolvendo alunos nos temas de contabilidade de custos e economia.',
        ],
      },
      {
        empresa: 'Rói Contabilidade',
        cargo: 'Analista Fiscal BPO',
        periodo: 'Março/2024 – Novembro/2024',
        atividades: [
          'Atuação analítica dedicada a clientes do regime de Lucro Real.',
          'Elaboração e análise de relatórios gerenciais para suporte à tomada de decisão.',
        ],
      },
      {
        empresa: 'Ribeiro e Associados',
        cargo: 'Analista Fiscal',
        periodo: 'Julho/2023 – Março/2024',
        atividades: [
          'Realização de apuração de impostos periódicos.',
          'Foco no atendimento consultivo e suporte direto aos clientes do escritório.',
        ],
      },
      {
        empresa: 'Gicon Contabilidade',
        cargo: 'Analista Fiscal',
        periodo: 'Abril/2021 – Julho/2023',
        atividades: [
          'Execução de processos de emissão de notas fiscais, cálculos tributários e envio de obrigações acessórias rotineiras.',
        ],
      },
      {
        empresa: 'Veca',
        cargo: 'Assistente Fiscal',
        periodo: 'Novembro/2014 – Março/2019',
        atividades: [
          'Suporte ativo nas rotinas operacionais de fechamento fiscal mensal e na estruturação de arquivos para o SPED.',
        ],
      },
    ],
    formacao: 'Bacharelado em Ciências Contábeis – Universidade Estácio de Sá (2014 – 2019)',
    ferramentas: [
      'Sistemas Integrados (ERPs): Domínio Sistemas, Questor.',
      'Pacote Office: Microsoft Excel (Nível Intermediário).',
    ],
  };

  get whatsappLink(): string {
    const cleanPhone = this.cv.contato.telefone.replace(/\D/g, '');
    return `https://wa.me/55${cleanPhone}`;
  }
}
