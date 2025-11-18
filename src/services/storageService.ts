import type { User, Product, Company, Order } from '../types';

// Mock data storage
const STORAGE_KEYS = {
  USERS: 'saas_users',
  PRODUCTS: 'saas_products',
  COMPANY: 'saas_company',
  ORDERS: 'saas_orders',
  CURRENT_USER: 'saas_current_user',
  MESSAGES: 'saas_messages_sent',
  CHATBOT_ENABLED: 'saas_chatbot_enabled',
};

// Initialize mock data
const initializeMockData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const mockUsers: User[] = [
      {
        id: '1',
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'John Doe',
        email: 'user@example.com',
        password: 'user123',
        role: 'user',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(mockUsers));
  }

  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Gel de Ácido Hialurônico Premium',
        description: 'Gel hidratante com ácido hialurônico de baixo peso molecular, ideal para uso diário e manutenção após procedimentos faciais.',
        price: 129.90,
        category: 'Skincare',
        image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Premium%20hyaluronic%20acid%20gel%20skincare%20product%20bottle%20elegant%20design&image_size=square',
        stock: 50,
        featured: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Creme Corporal Firmador',
        description: 'Creme redutor e firmador com colágeno e elastina. Auxilia na firmeza da pele.',
        price: 159.90,
        category: 'Tratamento Corporal',
        image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Body%20firming%20cream%20jar%20elegant%20skincare%20product&image_size=square',
        stock: 30,
        featured: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '3',
        name: 'Máscara de Ouro 24k',
        description: 'Máscara hidratante e iluminadora com micropartículas de ouro.',
        price: 199.00,
        category: 'Skincare',
        image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Luxury%20gold%2024k%20face%20mask%20skincare%20product%20elegant&image_size=square',
        stock: 20,
        featured: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(mockProducts));
  }

  if (!localStorage.getItem(STORAGE_KEYS.COMPANY)) {
    const mockCompany: Company = {
      id: '1',
      name: 'Clínica RenovaLux Estética Avançada',
      slogan: 'Sua beleza, nossa ciência.',
      description: 'Clínica especializada em estética avançada com tecnologia de ponta e profissionais qualificados.',
      about: 'A RenovaLux é uma clínica de estética avançada que combina ciência e tecnologia para proporcionar os melhores resultados em tratamentos faciais e corporais. Nossa equipe é composta por profissionais altamente qualificados e comprometidos com a excelência.',
      phone: '(11) 99876-5432',
      email: 'contato@renovalux.com',
      address: 'Avenida das Flores, 1050 - Parque Primavera, São Paulo - SP',
      socialMedia: {
        instagram: '@renovalux_estetica',
        facebook: 'renovalux',
        linkedin: 'renovalux',
      },
      benefits: [
        'Equipamentos certificados pela Anvisa',
        'Equipe especializada com formação contínua',
        'Sala exclusiva para relaxamento pré-procedimento',
        'Estacionamento conveniado',
        'Tecnologias de última geração',
      ],
      services: [
        {
          id: '1',
          name: 'Limpeza de Pele Profunda',
          description: 'Remove cravos, impurezas e promove renovação celular. Inclui máscara calmante e alta frequência.',
          category: 'facial',
          duration: '1h20',
          price: 180,
          benefits: ['Redução de acne', 'Melhora da textura da pele', 'Desobstrução de poros'],
        },
        {
          id: '2',
          name: 'Harmonização Facial Completa',
          description: 'Conjunto de técnicas que realçam a beleza natural e rejuvenescem o rosto.',
          category: 'facial',
          duration: '2h',
          price: 1800,
          benefits: ['Melhora da simetria', 'Rejuvenescimento', 'Realce dos pontos fortes do rosto'],
        },
        {
          id: '3',
          name: 'Drenagem Linfática',
          description: 'Técnica manual que estimula o sistema linfático.',
          category: 'corporal',
          duration: '1h',
          price: 150,
          benefits: ['Reduz inchaço', 'Melhora circulação', 'Relaxamento profundo'],
        },
      ],
      team: [
        {
          id: '1',
          name: 'Dra. Mariana Ribeiro',
          role: 'Biomédica Esteta',
          description: 'Especialista em estética avançada, com foco em procedimentos faciais e rejuvenescimento.',
          photo: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20female%20doctor%20white%20coat%20confident%20smile&image_size=square',
          specialties: ['Harmonização facial', 'Toxina botulínica', 'Preenchimento labial'],
        },
        {
          id: '2',
          name: 'Carla Santos',
          role: 'Esteticista',
          description: 'Especializada em tratamentos faciais e corporais com técnicas tradicionais e modernas.',
          photo: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20female%20esthetician%20white%20uniform%20friendly%20smile&image_size=square',
          specialties: ['Limpeza de pele', 'Tratamentos corporais', 'Drenagem linfática'],
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.COMPANY, JSON.stringify(mockCompany));
  }

  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
  }

  if (!localStorage.getItem(STORAGE_KEYS.MESSAGES)) {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(0));
  }

  if (!localStorage.getItem(STORAGE_KEYS.CHATBOT_ENABLED)) {
    localStorage.setItem(STORAGE_KEYS.CHATBOT_ENABLED, JSON.stringify(true));
  }
};

// Initialize data on module load
initializeMockData();

export const storage = {
  getUsers: (): User[] => {
    const data = localStorage.getItem(STORAGE_KEYS.USERS);
    return data ? JSON.parse(data) : [];
  },

  getProducts: (): Product[] => {
    const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return data ? JSON.parse(data) : [];
  },

  getCompany: (): Company | null => {
    const data = localStorage.getItem(STORAGE_KEYS.COMPANY);
    return data ? JSON.parse(data) : null;
  },

  getOrders: (): Order[] => {
    const data = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return data ? JSON.parse(data) : [];
  },

  getMessageCount: (): number => {
    const data = localStorage.getItem(STORAGE_KEYS.MESSAGES);
    return data ? JSON.parse(data) : 0;
  },

  getChatbotEnabled: (): boolean => {
    const data = localStorage.getItem(STORAGE_KEYS.CHATBOT_ENABLED);
    return data ? JSON.parse(data) : true;
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },

  saveUser: (user: User): void => {
    const users = storage.getUsers();
    const existingIndex = users.findIndex(u => u.id === user.id);
    
    if (existingIndex >= 0) {
      users[existingIndex] = user;
    } else {
      users.push(user);
    }
    
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  saveProduct: (product: Product): void => {
    const products = storage.getProducts();
    const existingIndex = products.findIndex(p => p.id === product.id);
    
    if (existingIndex >= 0) {
      products[existingIndex] = product;
    } else {
      products.push(product);
    }
    
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },

  setProducts: (products: Product[]): void => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },

  saveCompany: (company: Company): void => {
    localStorage.setItem(STORAGE_KEYS.COMPANY, JSON.stringify(company));
  },

  saveOrder: (order: Order): void => {
    const orders = storage.getOrders();
    orders.push(order);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  },

  setMessageCount: (count: number): void => {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(count));
  },

  setChatbotEnabled: (enabled: boolean): void => {
    localStorage.setItem(STORAGE_KEYS.CHATBOT_ENABLED, JSON.stringify(enabled));
  },

  setCurrentUser: (user: User | null): void => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },

  deleteProduct: (productId: string): void => {
    const products = storage.getProducts();
    const filteredProducts = products.filter(p => p.id !== productId);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(filteredProducts));
  },
};