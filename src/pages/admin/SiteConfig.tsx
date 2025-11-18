import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import Navbar from '../../components/common/Navbar';
import type { Product, TeamMember } from '../../types';
import { productService, companyService } from '../../services/apiService';
import { storage } from '../../services/storageService';
import { Plus, Trash2, Edit, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SiteConfigForm {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    imageUrl: string;
  };
  about: {
    title: string;
    description: string;
  };
}

const AdminSiteConfig = () => {
  const [form, setForm] = useState<SiteConfigForm>(() => {
    try {
      const saved = localStorage.getItem('siteConfig');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      void 0;
    }
    return {
      hero: {
        title: 'Clínica RenovaLux',
        subtitle: 'Sua beleza, nossa ciência.',
        description: 'Especialistas em estética avançada com tecnologia de ponta e profissionais qualificados.',
        imageUrl: '',
      },
      about: {
        title: 'Sobre a RenovaLux',
        description: 'Somos uma clínica de estética avançada que combina ciência e tecnologia para proporcionar os melhores resultados em tratamentos faciais e corporais.',
      },
    };
  });

  const [products, setProducts] = useState<Product[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [pForm, setPForm] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    image: '',
    featured: false,
  });
  const [tForm, setTForm] = useState({
    name: '',
    role: '',
    description: '',
    photo: '',
    specialties: ['', '', ''],
  });
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();

  // Removido auto-save: alterações só são persistidas ao clicar em "Salvar alterações"

  useEffect(() => {
    const load = async () => {
      try {
        const prods = await productService.getAllProducts();
        setProducts(prods);
        const company = await companyService.getCompanyInfo();
        setTeam(company?.team || []);
      } catch (e) {
        console.error(e);
      }
    };
    load();
  }, []);

  const updateField = (path: string, value: string) => {
    if (path.startsWith('hero.')) {
      const key = path.split('.')[1] as keyof SiteConfigForm['hero'];
      setForm(prev => ({ ...prev, hero: { ...prev.hero, [key]: value } }));
    } else {
      const key = path.split('.')[1] as keyof SiteConfigForm['about'];
      setForm(prev => ({ ...prev, about: { ...prev.about, [key]: value } }));
    }
  };

  const handleHeroImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = typeof reader.result === 'string' ? reader.result : '';
      setForm(prev => ({ ...prev, hero: { ...prev.hero, imageUrl: url } }));
    };
    reader.readAsDataURL(file);
  };

  const handleProductImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = typeof reader.result === 'string' ? reader.result : '';
      setPForm(prev => ({ ...prev, image: url }));
    };
    reader.readAsDataURL(file);
  };

  const handleTeamPhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = typeof reader.result === 'string' ? reader.result : '';
      setTForm(prev => ({ ...prev, photo: url }));
    };
    reader.readAsDataURL(file);
  };

  const saveConfig = async () => {
    try {
      localStorage.setItem('siteConfig', JSON.stringify(form));
      storage.setProducts(products);
      const company = await companyService.getCompanyInfo();
      if (company) {
        await companyService.updateCompanyInfo({ ...company, team });
      }
      setShowToast(true);
      setTimeout(() => {
        navigate('/');
      }, 800);
    } catch (e) {
      console.error(e);
    }
  };

  

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      {showToast && (
        <div className="fixed top-4 right-4 z-50">
          <div className="flex items-center gap-3 bg-gradient-to-r from-green-600 to-green-500 text-white px-5 py-3 rounded-xl shadow-xl">
            <CheckCircle className="h-6 w-6" />
            <div>
              <div className="font-semibold">Alterações salvas com sucesso</div>
              <div className="text-sm opacity-90">Redirecionando para a página inicial…</div>
            </div>
          </div>
        </div>
      )}
      <div className="pt-24 p-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Aparência do Site</h1>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Header (Hero)</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input value={form.hero.title} onChange={(e)=>updateField('hero.title', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Título" />
                <input value={form.hero.subtitle} onChange={(e)=>updateField('hero.subtitle', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Subtítulo" />
              </div>
              <textarea value={form.hero.description} onChange={(e)=>updateField('hero.description', e.target.value)} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Descrição" />
              <input value={form.hero.imageUrl} onChange={(e)=>updateField('hero.imageUrl', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="URL da imagem de fundo do header" />
              <div className="flex items-center gap-3">
                <input type="file" accept="image/*" onChange={handleHeroImageUpload} className="block w-full text-sm text-gray-700" />
              </div>
              <p className="text-sm text-gray-500">Se não preencher a URL, será usado o gradiente padrão.</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Quem Somos</h2>
            <div className="space-y-4">
              <input value={form.about.title} onChange={(e)=>updateField('about.title', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Título da seção" />
              <textarea value={form.about.description} onChange={(e)=>updateField('about.description', e.target.value)} rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Descrição" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Produtos</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const data: Product = {
                  id: editingProduct?.id || `temp-${Date.now()}`,
                  name: pForm.name,
                  description: pForm.description,
                  price: parseFloat(pForm.price || '0'),
                  category: pForm.category,
                  stock: parseInt(pForm.stock || '0'),
                  image: pForm.image || `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(pForm.name)}%20product%20professional&image_size=square`,
                  featured: pForm.featured,
                  createdAt: editingProduct?.createdAt || new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                };
                if (editingProduct) {
                  setProducts(prev => prev.map(p => p.id === editingProduct.id ? data : p));
                } else {
                  setProducts(prev => [...prev, data]);
                }
                setEditingProduct(null);
                setPForm({ name:'', description:'', price:'', category:'', stock:'', image:'', featured:false });
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input value={pForm.name} onChange={(e)=>setPForm(prev=>({...prev,name:e.target.value}))} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Nome" />
                <input value={pForm.category} onChange={(e)=>setPForm(prev=>({...prev,category:e.target.value}))} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Categoria" />
                <input value={pForm.image} onChange={(e)=>setPForm(prev=>({...prev,image:e.target.value}))} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="URL da imagem" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input type="file" accept="image/*" onChange={handleProductImageUpload} className="px-3 py-2 border border-gray-300 rounded-md" />
              </div>
              <textarea value={pForm.description} onChange={(e)=>setPForm(prev=>({...prev,description:e.target.value}))} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Descrição" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
                <input type="number" value={pForm.price} onChange={(e)=>setPForm(prev=>({...prev,price:e.target.value}))} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Preço" />
                <input type="number" value={pForm.stock} onChange={(e)=>setPForm(prev=>({...prev,stock:e.target.value}))} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Estoque" />
                <label className="inline-flex items-center gap-2 text-sm text-gray-700"><input type="checkbox" checked={pForm.featured} onChange={(e)=>setPForm(prev=>({...prev,featured:e.target.checked}))} /> Destaque</label>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors flex items-center">
                  <Plus className="h-4 w-4 mr-2" /> {editingProduct ? 'Salvar' : 'Adicionar Produto'}
                </button>
                {editingProduct && (
                  <button type="button" onClick={()=>{setEditingProduct(null); setPForm({ name:'', description:'', price:'', category:'', stock:'', image:'', featured:false });}} className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Cancelar edição</button>
                )}
              </div>
            </form>

            <div className="mt-6 border-t pt-6">
              <div className="space-y-3">
                {products.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="h-12 w-12 rounded object-cover" />
                      <div>
                        <div className="font-medium text-gray-900">{p.name}</div>
                        <div className="text-sm text-gray-600">{p.category} • R$ {p.price.toFixed(2)} • {p.stock} un.</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={()=>{setEditingProduct(p); setPForm({ name:p.name, description:p.description, price:p.price.toString(), category:p.category, stock:p.stock.toString(), image:p.image, featured:p.featured });}} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50"><Edit className="h-4 w-4" /></button>
                      <button onClick={()=>{setProducts(prev=>prev.filter(x=>x.id!==p.id));}} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50 text-red-600"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                ))}
                {products.length === 0 && (
                  <div className="text-sm text-gray-500">Nenhum produto cadastrado.</div>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Equipe</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const member: TeamMember = {
                  id: editingMember?.id || `temp-${Date.now()}`,
                  name: tForm.name,
                  role: tForm.role,
                  description: tForm.description,
                  photo: tForm.photo || `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(tForm.name)}%20professional%20portrait&image_size=square`,
                  specialties: tForm.specialties.filter(s=>s.trim()!=='')
                };
                const updated = editingMember ? team.map(m=>m.id===editingMember.id?member:m) : [...team, member];
                setTeam(updated);
                setEditingMember(null);
                setTForm({ name:'', role:'', description:'', photo:'', specialties:['','',''] });
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input value={tForm.name} onChange={(e)=>setTForm(prev=>({...prev,name:e.target.value}))} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Nome" />
                <input value={tForm.role} onChange={(e)=>setTForm(prev=>({...prev,role:e.target.value}))} className="px-3 py-2 border border-gray-300 rounded-md" placeholder="Cargo" />
              </div>
              <textarea value={tForm.description} onChange={(e)=>setTForm(prev=>({...prev,description:e.target.value}))} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Descrição" />
              <input value={tForm.photo} onChange={(e)=>setTForm(prev=>({...prev,photo:e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="URL da foto" />
              <input type="file" accept="image/*" onChange={handleTeamPhotoUpload} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {tForm.specialties.map((s, i)=> (
                  <input key={i} value={s} onChange={(e)=>{const a=[...tForm.specialties]; a[i]=e.target.value; setTForm(prev=>({...prev, specialties:a}));}} className="px-3 py-2 border border-gray-300 rounded-md" placeholder={`Especialidade ${i+1}`} />
                ))}
              </div>
              <div className="flex gap-2">
                <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors flex items-center">
                  <Plus className="h-4 w-4 mr-2" /> {editingMember ? 'Salvar' : 'Adicionar Membro'}
                </button>
                {editingMember && (
                  <button type="button" onClick={()=>{setEditingMember(null); setTForm({ name:'', role:'', description:'', photo:'', specialties:['','',''] });}} className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Cancelar edição</button>
                )}
              </div>
            </form>

            <div className="mt-6 border-t pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {team.map(m => (
                  <div key={m.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <img src={m.photo} alt={m.name} className="h-12 w-12 rounded-full object-cover" />
                      <div>
                        <div className="font-medium text-gray-900">{m.name}</div>
                        <div className="text-sm text-gray-600">{m.role}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={()=>{setEditingMember(m); setTForm({ name:m.name, role:m.role, description:m.description, photo:m.photo, specialties:(m.specialties||[]).slice(0,3).concat(Array(3-(m.specialties?.length||0)).fill('')) });}} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50"><Edit className="h-4 w-4" /></button>
                      <button onClick={()=>{setTeam(prev=>prev.filter(x=>x.id!==m.id));}} className="p-2 rounded-md border border-gray-300 hover:bg-gray-50 text-red-600"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                ))}
                {team.length === 0 && (
                  <div className="text-sm text-gray-500">Nenhum membro cadastrado.</div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button onClick={saveConfig} className="w-full bg-primary-600 text-white py-3 px-4 rounded-md hover:bg-primary-700 transition-colors">
              Salvar alterações
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSiteConfig;