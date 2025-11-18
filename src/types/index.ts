export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Company {
  id: string;
  name: string;
  slogan: string;
  description: string;
  about: string;
  phone: string;
  email: string;
  address: string;
  socialMedia: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
  };
  benefits: string[];
  services: Service[];
  team: TeamMember[];
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  category: 'facial' | 'corporal' | 'outros';
  duration: string;
  price: number;
  benefits: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  photo: string;
  specialties?: string[];
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  product: Product;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

export interface ChatbotData {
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
    registro: string | null;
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