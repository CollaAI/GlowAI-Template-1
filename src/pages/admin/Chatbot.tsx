import { useState, useEffect } from 'react';
import { Copy, PlusCircle, Trash2, CheckCircle } from 'lucide-react';
import type { ChatbotData, Company } from '../../types';
import { companyService, chatbotService, messageService } from '../../services/apiService';
import Navbar from '../../components/common/Navbar';

interface FormData {
  empresa: {
    nome: string;
    cnpj: string;
    fundacao: string;
    slogan: string;
    missao: string;
    visao: string;
    valores: string[];
    contatos: {
      telefone: string;
      whatsapp: string;
      email: string;
      instagram: string;
      site: string;
    };
    endereco: {
      rua: string;
      numero: string;
      bairro: string;
      cidade: string;
      estado: string;
      cep: string;
      ponto_referencia: string;
    };
    horario_funcionamento: {
      segunda_sexta: string;
      sabado: string;
      domingo_feriados: string;
    };
    formas_pagamento: string[];
  };
  profissionais: Array<{
    nome: string;
    cargo: string;
    registro: string;
    experiencia: string;
    especialidades: string[];
    sobre: string;
    formacao: string;
  }>;
  produtos_vendidos: Array<{
    nome: string;
    categoria: string;
    preco: number;
    descricao: string;
  }>;
  servicos: {
    faciais: Array<{
      nome: string;
      duracao: string;
      preco: number;
      descricao: string;
      beneficios: string[];
    }>;
    corporais: Array<{
      nome: string;
      duracao: string;
      preco: number;
      descricao: string;
      beneficios: string[];
    }>;
  };
  planos: Array<{
    nome: string;
    valor_mensal: number;
    beneficios: string[];
  }>;
  politicas: {
    cancelamento: string;
    reembolso: string;
    atrasos: string;
  };
  diferenciais: string[];
  avaliacoes: Array<{
    cliente: string;
    nota: number;
    comentario: string;
  }>;
}

const AdminChatbot = () => {
  const [chatbotData, setChatbotData] = useState<ChatbotData | null>(null);
  const [, setCompanyInfo] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastText, setToastText] = useState('');
  const [chatbotEnabled, setChatbotEnabled] = useState(true);
  const [messageCount, setMessageCount] = useState(0);
  // const [, setSaved] = useState(false);

  // Form states
  const [formData, setFormData] = useState<FormData>({
    empresa: {
      nome: '',
      cnpj: '',
      fundacao: '',
      slogan: '',
      missao: '',
      visao: '',
      valores: ['', '', '', ''],
      contatos: {
        telefone: '',
        whatsapp: '',
        email: '',
        instagram: '',
        site: '',
      },
      endereco: {
        rua: '',
        numero: '',
        bairro: '',
        cidade: '',
        estado: '',
        cep: '',
        ponto_referencia: '',
      },
      horario_funcionamento: {
        segunda_sexta: '',
        sabado: '',
        domingo_feriados: '',
      },
      formas_pagamento: ['', '', '', ''],
    },
    profissionais: [
      {
        nome: '',
        cargo: '',
        registro: '',
        experiencia: '',
        especialidades: ['', '', ''],
        sobre: '',
        formacao: '',
      },
    ],
    produtos_vendidos: [
      {
        nome: '',
        categoria: '',
        preco: 0,
        descricao: '',
      },
    ],
    servicos: {
      faciais: [
        {
          nome: '',
          duracao: '',
          preco: 0,
          descricao: '',
          beneficios: ['', '', ''],
        },
      ],
      corporais: [
        {
          nome: '',
          duracao: '',
          preco: 0,
          descricao: '',
          beneficios: ['', '', ''],
        },
      ],
    },
    planos: [
      {
        nome: '',
        valor_mensal: 0,
        beneficios: ['', '', ''],
      },
    ],
    politicas: {
      cancelamento: '',
      reembolso: '',
      atrasos: '',
    },
    diferenciais: ['', '', '', ''],
    avaliacoes: [
      {
        cliente: '',
        nota: 5,
        comentario: '',
      },
    ],
  });

  useEffect(() => {
    const saved = localStorage.getItem('chatbotFormData');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData(parsed);
        setLoading(false);
        return;
      } catch (e) {
        console.error(e);
      }
    }
    const loadCompanyData = async () => {
      try {
        const [enabled, messages, company] = await Promise.all([
          chatbotService.getEnabled(),
          messageService.getMessageCount(),
          companyService.getCompanyInfo(),
        ]);
        setChatbotEnabled(enabled);
        setMessageCount(messages);
        if (company) {
          setCompanyInfo(company);
          setFormData({
            empresa: {
              nome: company.name,
              cnpj: '12.345.678/0001-99',
              fundacao: '2017-04-12',
              slogan: company.slogan,
              missao: company.description,
              visao: 'Ser reconhecida nacionalmente como referência em estética avançada',
              valores: company.benefits.slice(0, 4).concat(Array(4).fill('').slice(company.benefits.length)),
              contatos: {
                telefone: company.phone,
                whatsapp: '(11) 98888-7777',
                email: company.email,
                instagram: company.socialMedia?.instagram || '@renovalux_estetica',
                site: 'https://www.renovalux.com',
              },
              endereco: {
                rua: 'Avenida das Flores',
                numero: '1050',
                bairro: 'Parque Primavera',
                cidade: 'São Paulo',
                estado: 'SP',
                cep: '04567-000',
                ponto_referencia: 'Próximo ao Shopping Primavera',
              },
              horario_funcionamento: {
                segunda_sexta: '08:00 - 20:00',
                sabado: '08:00 - 14:00',
                domingo_feriados: 'Fechado',
              },
              formas_pagamento: ['Dinheiro', 'Pix', 'Cartão de Crédito', 'Cartão de Débito'],
            },
            profissionais: company.team.map(member => ({
              nome: member.name,
              cargo: member.role,
              registro: member.role.includes('Biomédica') ? 'CRBM 25698' : member.role.includes('Fisioterapeuta') ? 'CREFITO 103254-F' : '',
              experiencia: '5 anos',
              especialidades: member.specialties?.slice(0, 3) || [],
              sobre: member.description,
              formacao: 'Formação em área relacionada',
            })),
            produtos_vendidos: [
              {
                nome: 'Gel de Ácido Hialurônico Premium',
                categoria: 'Skincare',
                preco: 129.90,
                descricao: 'Gel hidratante com ácido hialurônico de baixo peso molecular',
              },
            ],
            servicos: {
              faciais: company.services.filter(s => s.category === 'facial').map(service => ({
                nome: service.name,
                duracao: service.duration,
                preco: service.price,
                descricao: service.description,
                beneficios: service.benefits,
              })),
              corporais: company.services.filter(s => s.category === 'corporal').map(service => ({
                nome: service.name,
                duracao: service.duration,
                preco: service.price,
                descricao: service.description,
                beneficios: service.benefits,
              })),
            },
            planos: [
              {
                nome: 'Plano Essencial',
                valor_mensal: 249.90,
                beneficios: ['2 limpezas de pele por mês', '10% de desconto em serviços'],
              },
            ],
            politicas: {
              cancelamento: 'Cancelamentos devem ser realizados com pelo menos 6 horas de antecedência',
              reembolso: 'Procedimentos realizados não são reembolsáveis',
              atrasos: 'Atrasos superiores a 15 minutos podem resultar no reagendamento',
            },
            diferenciais: company.benefits.slice(0, 4),
            avaliacoes: [
              {
                cliente: 'Ana Paula Dias',
                nota: 5,
                comentario: 'Lugar impecável. Atendimento sensacional!',
              },
            ],
          });
        }
      } catch (error) {
        console.error('Error loading company data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadCompanyData();
  }, []);

  useEffect(() => {
    if (!loading) {
      try {
        localStorage.setItem('chatbotFormData', JSON.stringify(formData));
      } catch (e) {
        console.error(e);
      }
    }
  }, [formData, loading]);

  

  const copyToClipboard = async () => {
    if (chatbotData) {
      try {
        await navigator.clipboard.writeText(JSON.stringify(chatbotData, null, 2));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        setToastText('JSON copiado com sucesso');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 1400);
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
    }
  };

  const downloadJSON = () => {
    if (chatbotData) {
      const dataStr = JSON.stringify(chatbotData, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      
      const exportFileDefaultName = 'chatbot-data.json';
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
      setToastText('Download realizado com sucesso');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 1400);
    }
  };

  const generateAndDownloadJSON = () => {
    const jsonData: ChatbotData = {
      empresa: {
        ...formData.empresa,
        valores: formData.empresa.valores.filter(v => v.trim() !== ''),
        formas_pagamento: formData.empresa.formas_pagamento.filter(v => v.trim() !== ''),
      },
      profissionais: formData.profissionais.map(p => ({
        ...p,
        registro: p.registro && p.registro.trim() !== '' ? p.registro : null,
        especialidades: p.especialidades.filter(e => e.trim() !== ''),
      })),
      produtos_vendidos: formData.produtos_vendidos.filter(p => p.nome.trim() !== ''),
      servicos: {
        faciais: formData.servicos.faciais.map(s => ({
          ...s,
          beneficios: s.beneficios.filter(b => b.trim() !== ''),
        })),
        corporais: formData.servicos.corporais.map(s => ({
          ...s,
          beneficios: s.beneficios.filter(b => b.trim() !== ''),
        })),
      },
      planos: formData.planos.map(pl => ({
        ...pl,
        beneficios: pl.beneficios.filter(b => b.trim() !== ''),
      })),
      politicas: formData.politicas,
      diferenciais: formData.diferenciais.filter(d => d.trim() !== ''),
      avaliacoes: formData.avaliacoes.filter(a => a.cliente.trim() !== ''),
    };
    setChatbotData(jsonData);
    const dataStr = JSON.stringify(jsonData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', 'chatbot-data.json');
    linkElement.click();
    setToastText('Download realizado com sucesso');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 1400);
  };

  const updateField = (path: string, value: string | number | string[]) => {
    const keys = path.split('.');
    const newFormData = { ...formData };
    let current: any = newFormData;
    
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    
    current[keys[keys.length - 1]] = value;
    setFormData(newFormData);
  };

  const updateArrayField = (path: string, index: number, value: string) => {
    const keys = path.split('.');
    const newFormData = { ...formData };
    let current: any = newFormData;
    
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    
    const array = [...current[keys[keys.length - 1]]];
    array[index] = value;
    current[keys[keys.length - 1]] = array;
    setFormData(newFormData);
  };

  const addItem = (path: string, template: any) => {
    const keys = path.split('.');
    const newFormData = { ...formData };
    let current: any = newFormData;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    const arr = Array.isArray(current[keys[keys.length - 1]]) ? [...current[keys[keys.length - 1]]] : [];
    arr.push(template);
    current[keys[keys.length - 1]] = arr;
    setFormData(newFormData);
  };

  const removeItem = (path: string, index: number) => {
    const keys = path.split('.');
    const newFormData = { ...formData };
    let current: any = newFormData;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    const arr = Array.isArray(current[keys[keys.length - 1]]) ? [...current[keys[keys.length - 1]]] : [];
    arr.splice(index, 1);
    current[keys[keys.length - 1]] = arr;
    setFormData(newFormData);
  };

  const addArrayElement = (path: string) => {
    const keys = path.split('.');
    const newFormData = { ...formData };
    let current: any = newFormData;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    const arr = Array.isArray(current[keys[keys.length - 1]]) ? [...current[keys[keys.length - 1]]] : [];
    arr.push('');
    current[keys[keys.length - 1]] = arr;
    setFormData(newFormData);
  };

  const removeArrayElement = (path: string, index: number) => {
    const keys = path.split('.');
    const newFormData = { ...formData };
    let current: any = newFormData;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    const arr = Array.isArray(current[keys[keys.length - 1]]) ? [...current[keys[keys.length - 1]]] : [];
    arr.splice(index, 1);
    current[keys[keys.length - 1]] = arr;
    setFormData(newFormData);
  };

  const disableChatbot = async () => {
    try {
      await chatbotService.setEnabled(false);
      setChatbotEnabled(false);
      setToastText('Chatbot desativado');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 1400);
    } catch (e) {
      console.error(e);
    }
  };

  const MESSAGE_LIMIT = 20000;
  const overage = Math.max(0, messageCount - MESSAGE_LIMIT);
  const overageBlocks = overage > 0 ? Math.ceil(overage / 1000) : 0;
  const extraCost = overageBlocks * 10;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-24 p-4">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-64 mb-8"></div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-10 bg-gray-200 rounded"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      {showToast && (
        <div className="fixed top-4 right-4 z-50">
          <div className="flex items-center gap-3 bg-gradient-to-r from-green-600 to-green-500 text-white px-5 py-3 rounded-xl shadow-xl">
            <CheckCircle className="h-6 w-6" />
            <div>
              <div className="font-semibold">{toastText}</div>
            </div>
          </div>
        </div>
      )}
      <div className="pt-24 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Informações para o Chatbot</h1>
            <button
              onClick={disableChatbot}
              className={`w-full md:w-auto px-4 py-2 rounded-md text-sm md:text-base text-white ${chatbotEnabled ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-300 cursor-not-allowed'}`}
              disabled={!chatbotEnabled}
            >
              Desativar Chatbot
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Mensagens Enviadas</p>
                  <p className="text-3xl font-bold text-gray-900">{messageCount}</p>
                </div>
              </div>
              <div className="mt-4">
                <div className="h-2 bg-gray-100 rounded">
                  <div
                    className="h-2 bg-indigo-600 rounded"
                    style={{ width: `${Math.min(100, (messageCount / MESSAGE_LIMIT) * 100)}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                  <span>{messageCount} / {MESSAGE_LIMIT}</span>
                  {overage > 0 ? (
                    <span className="text-red-600">Excesso: {overage}</span>
                  ) : (
                    <span>Dentro do plano</span>
                  )}
                </div>
                {overage > 0 && (
                  <div className="mt-2 text-sm text-gray-700">
                    Custo extra: R$ {extraCost.toLocaleString('pt-BR')}
                  </div>
                )}
              </div>
            </div>
          </div>

        {/* Form Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Informações da Empresa</h2>
          
          <div className="space-y-6">
            {/* Company Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nome da Empresa</label>
                <input
                  type="text"
                  value={formData.empresa.nome}
                  onChange={(e) => updateField('empresa.nome', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">CNPJ</label>
                <input
                  type="text"
                  value={formData.empresa.cnpj}
                  onChange={(e) => updateField('empresa.cnpj', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fundação</label>
              <input
                type="text"
                value={formData.empresa.fundacao}
                onChange={(e) => updateField('empresa.fundacao', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Slogan</label>
              <input
                type="text"
                value={formData.empresa.slogan}
                onChange={(e) => updateField('empresa.slogan', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Missão</label>
              <textarea
                value={formData.empresa.missao}
                onChange={(e) => updateField('empresa.missao', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Visão</label>
              <textarea
                value={formData.empresa.visao}
                onChange={(e) => updateField('empresa.visao', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Valores */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Valores (Motivos por qual o cliente deve escolher seus serviços)</label>
              <div className="space-y-2">
                {formData.empresa.valores.map((valor, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={valor}
                      onChange={(e) => updateArrayField('empresa.valores', index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder={`Valor ${index + 1}`}
                    />
                    <button type="button" onClick={() => removeArrayElement('empresa.valores', index)} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                <button type="button" onClick={() => addArrayElement('empresa.valores')} className="mt-2 inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50">
                  <PlusCircle className="h-4 w-4 mr-2" />Adicionar valor
                </button>
              </div>
            </div>

            {/* Contatos */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Contatos</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" value={formData.empresa.contatos.telefone} onChange={(e)=>updateField('empresa.contatos.telefone', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Telefone" />
                <input type="text" value={formData.empresa.contatos.whatsapp} onChange={(e)=>updateField('empresa.contatos.whatsapp', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Whatsapp" />
                <input type="email" value={formData.empresa.contatos.email} onChange={(e)=>updateField('empresa.contatos.email', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Email" />
                <input type="text" value={formData.empresa.contatos.instagram} onChange={(e)=>updateField('empresa.contatos.instagram', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Instagram" />
                <input type="text" value={formData.empresa.contatos.site} onChange={(e)=>updateField('empresa.contatos.site', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md md:col-span-2" placeholder="Site" />
              </div>
            </div>

            {/* Endereço */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Endereço</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" value={formData.empresa.endereco.rua} onChange={(e)=>updateField('empresa.endereco.rua', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Rua" />
                <input type="text" value={formData.empresa.endereco.numero} onChange={(e)=>updateField('empresa.endereco.numero', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Número" />
                <input type="text" value={formData.empresa.endereco.bairro} onChange={(e)=>updateField('empresa.endereco.bairro', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Bairro" />
                <input type="text" value={formData.empresa.endereco.cidade} onChange={(e)=>updateField('empresa.endereco.cidade', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Cidade" />
                <input type="text" value={formData.empresa.endereco.estado} onChange={(e)=>updateField('empresa.endereco.estado', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Estado" />
                <input type="text" value={formData.empresa.endereco.cep} onChange={(e)=>updateField('empresa.endereco.cep', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="CEP" />
                <input type="text" value={formData.empresa.endereco.ponto_referencia} onChange={(e)=>updateField('empresa.endereco.ponto_referencia', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md md:col-span-2" placeholder="Ponto de referência" />
              </div>
            </div>

            {/* Horário de Funcionamento */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Horário de Funcionamento</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input type="text" value={formData.empresa.horario_funcionamento.segunda_sexta} onChange={(e)=>updateField('empresa.horario_funcionamento.segunda_sexta', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Segunda a Sexta" />
                <input type="text" value={formData.empresa.horario_funcionamento.sabado} onChange={(e)=>updateField('empresa.horario_funcionamento.sabado', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Sábado" />
                <input type="text" value={formData.empresa.horario_funcionamento.domingo_feriados} onChange={(e)=>updateField('empresa.horario_funcionamento.domingo_feriados', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Domingo e Feriados" />
              </div>
            </div>

            {/* Formas de Pagamento */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Formas de Pagamento</label>
              <div className="space-y-2">
                {formData.empresa.formas_pagamento.map((fp, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={fp}
                      onChange={(e) => updateArrayField('empresa.formas_pagamento', index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder={`Forma ${index + 1}`}
                    />
                    <button type="button" onClick={() => removeArrayElement('empresa.formas_pagamento', index)} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                <button type="button" onClick={() => addArrayElement('empresa.formas_pagamento')} className="mt-2 inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50">
                  <PlusCircle className="h-4 w-4 mr-2" />Adicionar forma
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Profissionais */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Profissionais</h2>
          <div className="space-y-6">
            {formData.profissionais.map((prof, pIndex) => (
              <div key={pIndex} className="border rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input value={prof.nome} onChange={(e)=>updateField(`profissionais.${pIndex}.nome`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Nome" />
                  <input value={prof.cargo} onChange={(e)=>updateField(`profissionais.${pIndex}.cargo`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Cargo" />
                  <input value={prof.registro} onChange={(e)=>updateField(`profissionais.${pIndex}.registro`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Registro" />
                  <input value={prof.experiencia} onChange={(e)=>updateField(`profissionais.${pIndex}.experiencia`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Experiência" />
                </div>
                <div className="mt-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Especialidades</label>
                  <div className="space-y-2">
                    {prof.especialidades.map((esp, eIndex) => (
                      <div key={eIndex} className="flex items-center gap-2">
                        <input value={esp} onChange={(ev)=>updateArrayField(`profissionais.${pIndex}.especialidades`, eIndex, ev.target.value)} className="flex-1 px-3 py-2 border border-gray-300 rounded-md" placeholder={`Especialidade ${eIndex+1}`} />
                        <button type="button" onClick={()=>removeItem(`profissionais.${pIndex}.especialidades`, eIndex)} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    ))}
                    <button type="button" onClick={()=>addArrayElement(`profissionais.${pIndex}.especialidades`)} className="mt-2 inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><PlusCircle className="h-4 w-4 mr-2" />Adicionar especialidade</button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                  <input value={prof.sobre} onChange={(e)=>updateField(`profissionais.${pIndex}.sobre`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Sobre" />
                  <input value={prof.formacao} onChange={(e)=>updateField(`profissionais.${pIndex}.formacao`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Formação" />
                </div>
                <div className="mt-3 flex justify-end">
                  <button type="button" onClick={()=>removeItem('profissionais', pIndex)} className="inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><Trash2 className="h-4 w-4 mr-2" />Remover profissional</button>
                </div>
              </div>
            ))}
            <button type="button" onClick={()=>addItem('profissionais', {nome:'',cargo:'',registro:'',experiencia:'',especialidades:[''],sobre:'',formacao:''})} className="inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><PlusCircle className="h-4 w-4 mr-2" />Adicionar profissional</button>
          </div>
        </div>

        {/* Produtos vendidos */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Produtos Vendidos</h2>
          <div className="space-y-6">
            {formData.produtos_vendidos.map((prod, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
                <input value={prod.nome} onChange={(e)=>updateField(`produtos_vendidos.${idx}.nome`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Nome" />
                <input value={prod.categoria} onChange={(e)=>updateField(`produtos_vendidos.${idx}.categoria`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Categoria" />
                <input type="number" value={prod.preco} onChange={(e)=>updateField(`produtos_vendidos.${idx}.preco`, Number(e.target.value))} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Preço" />
                <div className="flex gap-2">
                  <input value={prod.descricao} onChange={(e)=>updateField(`produtos_vendidos.${idx}.descricao`, e.target.value)} className="flex-1 px-3 py-2 border border-gray-300 rounded-md" placeholder="Descrição" />
                  <button type="button" onClick={()=>removeItem('produtos_vendidos', idx)} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            ))}
            <button type="button" onClick={()=>addItem('produtos_vendidos', {nome:'',categoria:'',preco:0,descricao:''})} className="inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><PlusCircle className="h-4 w-4 mr-2" />Adicionar produto</button>
          </div>
        </div>

        {/* Serviços */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Serviços</h2>
          <h3 className="font-medium text-gray-900 mb-3">Faciais</h3>
          <div className="space-y-6 mb-6">
            {formData.servicos.faciais.map((serv, sIndex) => (
              <div key={sIndex} className="border rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <input value={serv.nome} onChange={(e)=>updateField(`servicos.faciais.${sIndex}.nome`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Nome" />
                  <input value={serv.duracao} onChange={(e)=>updateField(`servicos.faciais.${sIndex}.duracao`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Duração" />
                  <input type="number" value={serv.preco} onChange={(e)=>updateField(`servicos.faciais.${sIndex}.preco`, Number(e.target.value))} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Preço" />
                  <button type="button" onClick={()=>removeItem('servicos.faciais', sIndex)} className="px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><Trash2 className="h-4 w-4" /></button>
                </div>
                <input value={serv.descricao} onChange={(e)=>updateField(`servicos.faciais.${sIndex}.descricao`, e.target.value)} className="mt-3 w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Descrição" />
                <div className="mt-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Benefícios</label>
                  <div className="space-y-2">
                    {serv.beneficios.map((b, bIndex) => (
                      <div key={bIndex} className="flex items-center gap-2">
                        <input value={b} onChange={(ev)=>updateArrayField(`servicos.faciais.${sIndex}.beneficios`, bIndex, ev.target.value)} className="flex-1 px-3 py-2 border border-gray-300 rounded-md" placeholder={`Benefício ${bIndex+1}`} />
                        <button type="button" onClick={()=>removeItem(`servicos.faciais.${sIndex}.beneficios`, bIndex)} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    ))}
                    <button type="button" onClick={()=>addArrayElement(`servicos.faciais.${sIndex}.beneficios`)} className="mt-2 inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><PlusCircle className="h-4 w-4 mr-2" />Adicionar benefício</button>
                  </div>
                </div>
              </div>
            ))}
            <button type="button" onClick={()=>addItem('servicos.faciais', {nome:'',duracao:'',preco:0,descricao:'',beneficios:['']})} className="inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><PlusCircle className="h-4 w-4 mr-2" />Adicionar serviço facial</button>
          </div>

          <h3 className="font-medium text-gray-900 mb-3">Corporais</h3>
          <div className="space-y-6">
            {formData.servicos.corporais.map((serv, sIndex) => (
              <div key={sIndex} className="border rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <input value={serv.nome} onChange={(e)=>updateField(`servicos.corporais.${sIndex}.nome`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Nome" />
                  <input value={serv.duracao} onChange={(e)=>updateField(`servicos.corporais.${sIndex}.duracao`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Duração" />
                  <input type="number" value={serv.preco} onChange={(e)=>updateField(`servicos.corporais.${sIndex}.preco`, Number(e.target.value))} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Preço" />
                  <button type="button" onClick={()=>removeItem('servicos.corporais', sIndex)} className="px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><Trash2 className="h-4 w-4" /></button>
                </div>
                <input value={serv.descricao} onChange={(e)=>updateField(`servicos.corporais.${sIndex}.descricao`, e.target.value)} className="mt-3 w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Descrição" />
                <div className="mt-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Benefícios</label>
                  <div className="space-y-2">
                    {serv.beneficios.map((b, bIndex) => (
                      <div key={bIndex} className="flex items-center gap-2">
                        <input value={b} onChange={(ev)=>updateArrayField(`servicos.corporais.${sIndex}.beneficios`, bIndex, ev.target.value)} className="flex-1 px-3 py-2 border border-gray-300 rounded-md" placeholder={`Benefício ${bIndex+1}`} />
                        <button type="button" onClick={()=>removeItem(`servicos.corporais.${sIndex}.beneficios`, bIndex)} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    ))}
                    <button type="button" onClick={()=>addArrayElement(`servicos.corporais.${sIndex}.beneficios`)} className="mt-2 inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><PlusCircle className="h-4 w-4 mr-2" />Adicionar benefício</button>
                  </div>
                </div>
              </div>
            ))}
            <button type="button" onClick={()=>addItem('servicos.corporais', {nome:'',duracao:'',preco:0,descricao:'',beneficios:['']})} className="inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><PlusCircle className="h-4 w-4 mr-2" />Adicionar serviço corporal</button>
          </div>
        </div>

        {/* Planos */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Planos</h2>
          <div className="space-y-6">
            {formData.planos.map((plano, idx) => (
              <div key={idx} className="border rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input value={plano.nome} onChange={(e)=>updateField(`planos.${idx}.nome`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Nome" />
                  <input type="number" value={plano.valor_mensal} onChange={(e)=>updateField(`planos.${idx}.valor_mensal`, Number(e.target.value))} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Valor mensal" />
                  <button type="button" onClick={()=>removeItem('planos', idx)} className="px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><Trash2 className="h-4 w-4" /></button>
                </div>
                <div className="mt-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Benefícios</label>
                  <div className="space-y-2">
                    {plano.beneficios.map((b, bIndex) => (
                      <div key={bIndex} className="flex items-center gap-2">
                        <input value={b} onChange={(ev)=>updateArrayField(`planos.${idx}.beneficios`, bIndex, ev.target.value)} className="flex-1 px-3 py-2 border border-gray-300 rounded-md" placeholder={`Benefício ${bIndex+1}`} />
                        <button type="button" onClick={()=>removeItem(`planos.${idx}.beneficios`, bIndex)} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    ))}
                    <button type="button" onClick={()=>addArrayElement(`planos.${idx}.beneficios`)} className="mt-2 inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><PlusCircle className="h-4 w-4 mr-2" />Adicionar benefício</button>
                  </div>
                </div>
              </div>
            ))}
            <button type="button" onClick={()=>addItem('planos', {nome:'',valor_mensal:0,beneficios:['']})} className="inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><PlusCircle className="h-4 w-4 mr-2" />Adicionar plano</button>
          </div>
        </div>

        {/* Políticas */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Políticas</h2>
          <div className="space-y-4">
            <textarea value={formData.politicas.cancelamento} onChange={(e)=>updateField('politicas.cancelamento', e.target.value)} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Cancelamento" />
            <textarea value={formData.politicas.reembolso} onChange={(e)=>updateField('politicas.reembolso', e.target.value)} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Reembolso" />
            <textarea value={formData.politicas.atrasos} onChange={(e)=>updateField('politicas.atrasos', e.target.value)} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Atrasos" />
          </div>
        </div>

        {/* Diferenciais */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Diferenciais</h2>
          <div className="space-y-2">
            {formData.diferenciais.map((d, dIndex) => (
              <div key={dIndex} className="flex items-center gap-2">
                <input value={d} onChange={(e)=>updateArrayField('diferenciais', dIndex, e.target.value)} className="flex-1 px-3 py-2 border border-gray-300 rounded-md" placeholder={`Diferencial ${dIndex+1}`} />
                <button type="button" onClick={()=>removeItem('diferenciais', dIndex)} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
            <button type="button" onClick={()=>addArrayElement('diferenciais')} className="mt-2 inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><PlusCircle className="h-4 w-4 mr-2" />Adicionar diferencial</button>
          </div>
        </div>

        {/* Avaliações */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Avaliações</h2>
          <div className="space-y-6">
            {formData.avaliacoes.map((a, aIndex) => (
              <div key={aIndex} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
                <input value={a.cliente} onChange={(e)=>updateField(`avaliacoes.${aIndex}.cliente`, e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Cliente" />
                <input type="number" value={a.nota} onChange={(e)=>updateField(`avaliacoes.${aIndex}.nota`, Number(e.target.value))} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Nota" />
                <div className="flex gap-2 md:col-span-2">
                  <input value={a.comentario} onChange={(e)=>updateField(`avaliacoes.${aIndex}.comentario`, e.target.value)} className="flex-1 px-3 py-2 border border-gray-300 rounded-md" placeholder="Comentário" />
                  <button type="button" onClick={()=>removeItem('avaliacoes', aIndex)} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            ))}
            <button type="button" onClick={()=>addItem('avaliacoes', {cliente:'',nota:5,comentario:''})} className="inline-flex items-center px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"><PlusCircle className="h-4 w-4 mr-2" />Adicionar avaliação</button>
          </div>
        </div>

        {/* JSON Preview */}
        {chatbotData && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Json</h2>
              <div className="flex gap-2">
                <button
                  onClick={copyToClipboard}
                  className={`px-4 py-2 rounded-md transition-colors flex items-center ${
                    copied 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  {copied ? 'Copiado!' : 'Copiar'}
                </button>
                <button
                  onClick={downloadJSON}
                  className="px-4 py-2 rounded-md transition-colors bg-primary-600 text-white hover:bg-primary-700"
                >
                  Baixar
                </button>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3 overflow-auto max-h-72 border border-gray-200">
              <pre className="text-xs font-mono text-gray-800 leading-5">
                {JSON.stringify(chatbotData, null, 2)}
              </pre>
            </div>
          </div>
        )}
        {!chatbotData && (
          <div className="mt-6">
            <button
              onClick={generateAndDownloadJSON}
              className="w-full bg-primary-600 text-white py-3 px-4 rounded-md hover:bg-primary-700 transition-colors"
            >
              Baixar
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default AdminChatbot;