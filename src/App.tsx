import React from 'react';
import { 
  Database, 
  Code2, 
  Table as TableIcon, 
  Layers, 
  Filter, 
  ArrowDownAz, 
  Users, 
  BookOpen,
  CheckCircle2,
  Info,
  AlertTriangle,
  Link as LinkIcon,
  ChevronRight
} from 'lucide-react';

const SQLCode = ({ children }: { children: React.ReactNode }) => (
  <div className="sql-code">
    <pre className="whitespace-pre-wrap">{children}</pre>
  </div>
);

const SectionCard = ({ title, icon, children, id }: { title: string, icon: React.ReactNode, children: React.ReactNode, id: string }) => (
  <section id={id} className="mb-12 scroll-mt-20">
    <div className="flex items-center gap-4 mb-6">
      <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-200 text-indigo-600">
        {icon}
      </div>
      <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
    </div>
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
      {children}
    </div>
  </section>
);

export default function App() {
  const navItems = [
    { id: 'intro', label: 'Komut Grupları', icon: <Layers className="w-4 h-4" /> },
    { id: 'datatypes', label: 'Veri Tipleri', icon: <Code2 className="w-4 h-4" /> },
    { id: 'tables', label: 'Tablo İşlemleri', icon: <TableIcon className="w-4 h-4" /> },
    { id: 'constraints', label: 'Kısıtlamalar', icon: <CheckCircle2 className="w-4 h-4" /> },
    { id: 'crud', label: 'Veri İşlemleri', icon: <Database className="w-4 h-4" /> },
    { id: 'filtering', label: 'Filtreleme', icon: <Filter className="w-4 h-4" /> },
    { id: 'grouping', label: 'Gruplandırma', icon: <ArrowDownAz className="w-4 h-4" /> },
    { id: 'relations', label: 'İlişki Türleri', icon: <Users className="w-4 h-4" /> },
    { id: 'practice', label: 'Örnek Soru', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'mistakes', label: 'Kritik Hatalar', icon: <AlertTriangle className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Database className="w-8 h-8 text-indigo-600" />
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">Veri Tabanı Sınav Notları</h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Tüm Konular Tek Sayfada</p>
            </div>
          </div>
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map(item => (
              <a 
                key={item.id} 
                href={`#${item.id}`}
                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-2"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* 1. DDL vs DML */}
        <SectionCard id="intro" title="SQL Komut Grupları (DDL vs DML)" icon={<Layers />}>
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-indigo-600 flex items-center gap-2">
                <Info className="w-5 h-5" /> DDL (Data Definition Language)
              </h3>
              <p className="text-slate-600 text-sm">Veri tabanının <strong>yapısını/iskeletini</strong> tanımlar. Tablo, index, view gibi nesneleri yönetir.</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li><code className="bg-slate-100 px-1.5 py-0.5 rounded font-bold">CREATE</code>: Yeni nesne oluşturur.</li>
                <li><code className="bg-slate-100 px-1.5 py-0.5 rounded font-bold">ALTER</code>: Mevcut nesne yapısını değiştirir.</li>
                <li><code className="bg-slate-100 px-1.5 py-0.5 rounded font-bold">DROP</code>: Nesneyi tamamen siler.</li>
                <li><code className="bg-slate-100 px-1.5 py-0.5 rounded font-bold">TRUNCATE</code>: Tabloyu boşaltır (yapı kalır).</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-emerald-600 flex items-center gap-2">
                <Info className="w-5 h-5" /> DML (Data Manipulation Language)
              </h3>
              <p className="text-slate-600 text-sm">Tablo içindeki <strong>verileri</strong> yönetir. Kayıt ekleme, okuma, silme ve güncelleme yapar.</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li><code className="bg-slate-100 px-1.5 py-0.5 rounded font-bold">SELECT</code>: Veri okuma/listeleme.</li>
                <li><code className="bg-slate-100 px-1.5 py-0.5 rounded font-bold">INSERT</code>: Yeni kayıt ekleme.</li>
                <li><code className="bg-slate-100 px-1.5 py-0.5 rounded font-bold">UPDATE</code>: Mevcut kaydı değiştirme.</li>
                <li><code className="bg-slate-100 px-1.5 py-0.5 rounded font-bold">DELETE</code>: Kayıt silme.</li>
              </ul>
            </div>
          </div>
          <div className="bg-slate-900 text-slate-200 p-6 rounded-2xl">
            <h4 className="font-bold text-indigo-400 mb-4 flex items-center gap-2">
              <ArrowDownAz className="w-5 h-5" /> SQL Sorgu Çalışma Sırası
            </h4>
            <div className="flex flex-wrap gap-3 items-center text-sm font-mono">
              <span className="bg-slate-800 px-3 py-1.5 rounded border border-slate-700">1. FROM</span>
              <ChevronRight className="w-4 h-4 text-slate-700" />
              <span className="bg-slate-800 px-3 py-1.5 rounded border border-slate-700">2. WHERE</span>
              <ChevronRight className="w-4 h-4 text-slate-700" />
              <span className="bg-slate-800 px-3 py-1.5 rounded border border-slate-700">3. GROUP BY</span>
              <ChevronRight className="w-4 h-4 text-slate-700" />
              <span className="bg-slate-800 px-3 py-1.5 rounded border border-slate-700">4. HAVING</span>
              <ChevronRight className="w-4 h-4 text-slate-700" />
              <span className="bg-slate-800 px-3 py-1.5 rounded border border-slate-700">5. SELECT</span>
              <ChevronRight className="w-4 h-4 text-slate-700" />
              <span className="bg-slate-800 px-3 py-1.5 rounded border border-slate-700">6. ORDER BY</span>
            </div>
          </div>
        </SectionCard>

        {/* 2. CHAR vs VARCHAR */}
        <SectionCard id="datatypes" title="Veri Tipleri: CHAR vs VARCHAR" icon={<Code2 />}>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-2">CHAR(n) - Sabit Uzunluk</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Belirtilen n karakter kadar yer kaplar. Veri kısa olsa bile boşluklarla tamamlanır. Hızlıdır ama yer israfı yapabilir.</p>
              <p className="mt-3 text-xs font-bold text-indigo-600 uppercase tracking-wider">Kullanım: TC No, Plaka, Cinsiyet</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-2">VARCHAR(n) - Değişken Uzunluk</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Verinin gerçek uzunluğu kadar yer kaplar. Hafıza dostudur ama CHAR'a göre bir tık daha yavaştır.</p>
              <p className="mt-3 text-xs font-bold text-indigo-600 uppercase tracking-wider">Kullanım: Ad, Soyad, Adres, E-posta</p>
            </div>
          </div>
        </SectionCard>

        {/* 3. Tablo İşlemleri */}
        <SectionCard id="tables" title="Tablo İşlemleri (CREATE & ALTER)" icon={<TableIcon />}>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold mb-3 text-slate-800">Tablo Oluşturma</h3>
              <SQLCode>
                <span className="keyword">CREATE TABLE</span> <span className="table-name">Ogrenciler</span> (<br />
                &nbsp;&nbsp;<span className="column-name">OgrenciID</span> <span className="keyword">INT PRIMARY KEY</span>,<br />
                &nbsp;&nbsp;<span className="column-name">Ad</span> <span className="keyword">VARCHAR</span>(50) <span className="keyword">NOT NULL</span>,<br />
                &nbsp;&nbsp;<span className="column-name">Soyad</span> <span className="keyword">VARCHAR</span>(50)<br />
                );
              </SQLCode>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-3 text-slate-800">Tabloyu Değiştirme (ALTER)</h3>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                Tablo oluşturulduktan sonra yapısını değiştirmek için kullanılır. Kolon ekleme, silme veya veri tipi değiştirme işlemleri yapılır.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-slate-400 mb-2 uppercase">Kolon Ekleme</p>
                  <SQLCode>
                    <span className="keyword">ALTER TABLE</span> <span className="table-name">Ogrenciler</span><br />
                    <span className="keyword">ADD</span> <span className="column-name">Email</span> <span className="keyword">VARCHAR</span>(100);
                  </SQLCode>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 mb-2 uppercase">Kolon Silme</p>
                  <SQLCode>
                    <span className="keyword">ALTER TABLE</span> <span className="table-name">Ogrenciler</span><br />
                    <span className="keyword">DROP COLUMN</span> <span className="column-name">Email</span>;
                  </SQLCode>
                </div>
                <div className="md:col-span-2">
                  <p className="text-xs font-bold text-slate-400 mb-2 uppercase">Veri Tipi Değiştirme (SQL Server)</p>
                  <SQLCode>
                    <span className="keyword">ALTER TABLE</span> <span className="table-name">Ogrenciler</span><br />
                    <span className="keyword">ALTER COLUMN</span> <span className="column-name">Ad</span> <span className="keyword">VARCHAR</span>(100);
                  </SQLCode>
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* 4. Kısıtlamalar */}
        <SectionCard id="constraints" title="Kısıtlamalar (Constraints)" icon={<CheckCircle2 />}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {[
              { n: 'PRIMARY KEY', d: 'Benzersiz kimlik. Boş olamaz.' },
              { n: 'FOREIGN KEY', d: 'Başka tabloyla ilişki kurar.' },
              { n: 'NOT NULL', d: 'Boş bırakılamaz.' },
              { n: 'UNIQUE', d: 'Tekrarlanamaz değerler.' },
              { n: 'CHECK', d: 'Şart kontrolü (Yas > 18).' },
              { n: 'DEFAULT', d: 'Varsayılan değer atar.' },
            ].map((c, i) => (
              <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="text-xs font-bold text-indigo-600 mb-1">{c.n}</div>
                <div className="text-xs text-slate-600">{c.d}</div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* 5. CRUD */}
        <SectionCard id="crud" title="Veri İşlemleri (INSERT, SELECT, UPDATE, DELETE)" icon={<Database />}>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-slate-700 mb-2">INSERT</h4>
                <SQLCode>
                  <span className="keyword">INSERT INTO</span> <span className="table-name">Ogrenciler</span> (<span className="column-name">Ad, Soyad</span>)<br />
                  <span className="keyword">VALUES</span> (<span className="string">'Ahmet'</span>, <span className="string">'Yılmaz'</span>);
                </SQLCode>
              </div>
              <div>
                <h4 className="font-bold text-slate-700 mb-2">SELECT</h4>
                <SQLCode>
                  <span className="keyword">SELECT</span> <span className="column-name">Ad, Soyad</span> <span className="keyword">FROM</span> <span className="table-name">Ogrenciler</span><br />
                  <span className="keyword">WHERE</span> <span className="column-name">Sehir</span> = <span className="string">'Ankara'</span>;
                </SQLCode>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-slate-700 mb-2">UPDATE</h4>
                <SQLCode>
                  <span className="keyword">UPDATE</span> <span className="table-name">Ogrenciler</span><br />
                  <span className="keyword">SET</span> <span className="column-name">Soyad</span> = <span className="string">'Kaya'</span><br />
                  <span className="keyword">WHERE</span> <span className="column-name">ID</span> = 1;
                </SQLCode>
              </div>
              <div>
                <h4 className="font-bold text-slate-700 mb-2">DELETE</h4>
                <SQLCode>
                  <span className="keyword">DELETE FROM</span> <span className="table-name">Ogrenciler</span><br />
                  <span className="keyword">WHERE</span> <span className="column-name">ID</span> = 1;
                </SQLCode>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* 6. Filtreleme */}
        <SectionCard id="filtering" title="Filtreleme & Sıralama" icon={<Filter />}>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-slate-700 mb-2">LIKE (Benzerlik)</h4>
                <SQLCode>
                  <span className="comment">-- 'A' ile başlayanlar</span><br />
                  <span className="keyword">WHERE</span> <span className="column-name">Ad</span> <span className="keyword">LIKE</span> <span className="string">'A%'</span>;<br />
                  <span className="comment">-- İçinde 'an' geçenler</span><br />
                  <span className="keyword">WHERE</span> <span className="column-name">Ad</span> <span className="keyword">LIKE</span> <span className="string">'%an%'</span>;
                </SQLCode>
              </div>
              <div>
                <h4 className="font-bold text-slate-700 mb-2">IN & BETWEEN</h4>
                <SQLCode>
                  <span className="comment">-- Liste içinde arama</span><br />
                  <span className="keyword">WHERE</span> <span className="column-name">Sehir</span> <span className="keyword">IN</span> (<span className="string">'Ankara', 'İzmir'</span>);<br />
                  <span className="comment">-- Aralık arama</span><br />
                  <span className="keyword">WHERE</span> <span className="column-name">Yas</span> <span className="keyword">BETWEEN</span> 18 <span className="keyword">AND</span> 25;
                </SQLCode>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-slate-700 mb-2">ORDER BY (Sıralama)</h4>
                <SQLCode>
                  <span className="keyword">ORDER BY</span> <span className="column-name">Ad</span> <span className="keyword">ASC</span>; <span className="comment">-- A-Z</span><br />
                  <span className="keyword">ORDER BY</span> <span className="column-name">Fiyat</span> <span className="keyword">DESC</span>; <span className="comment">-- Büyükten küçüğe</span>
                </SQLCode>
              </div>
              <div>
                <h4 className="font-bold text-slate-700 mb-2">TOP & PERCENT</h4>
                <SQLCode>
                  <span className="keyword">SELECT TOP</span> 5 * <span className="keyword">FROM</span> <span className="table-name">Urunler</span>;<br />
                  <span className="keyword">SELECT TOP</span> 10 <span className="keyword">PERCENT</span> * <span className="keyword">FROM</span> <span className="table-name">Urunler</span>;
                </SQLCode>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* 7. Gruplandırma */}
        <SectionCard id="grouping" title="Fonksiyonlar & Gruplandırma" icon={<ArrowDownAz />}>
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'].map(f => (
                <div key={f} className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center font-bold text-indigo-600 text-xs">{f}</div>
              ))}
            </div>
            <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
              <h4 className="font-bold text-amber-900 mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" /> GROUP BY & HAVING Kuralı
              </h4>
              <p className="text-sm text-amber-800 leading-relaxed">WHERE satırları eler, HAVING grupları eler. HAVING içinde mutlaka agrega fonksiyonu (COUNT, SUM vb.) kullanılır.</p>
              <SQLCode>
                <span className="keyword">SELECT</span> <span className="column-name">Sehir</span>, <span className="keyword">COUNT</span>(*) <span className="keyword">FROM</span> <span className="table-name">Ogrenciler</span><br />
                <span className="keyword">GROUP BY</span> <span className="column-name">Sehir</span><br />
                <span className="keyword">HAVING COUNT</span>(*) &gt; 5;
              </SQLCode>
            </div>
          </div>
        </SectionCard>

        {/* 8. İlişki Türleri - DETAYLI */}
        <SectionCard id="relations" title="İlişki Türleri & Veri Bütünlüğü" icon={<Users />}>
          <div className="space-y-12">
            {/* Temel Kavramlar */}
            <div className="bg-indigo-900 text-white p-6 rounded-3xl shadow-xl shadow-indigo-100">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-indigo-300" /> İlişkisel Veri Tabanı Mantığı
              </h3>
              <div className="grid md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-2">
                  <p className="font-bold text-indigo-300">Primary Key (Birincil Anahtar):</p>
                  <p className="text-indigo-100">Her satırı benzersiz kılan kimliktir. Boş (NULL) olamaz ve tekrarlanamaz.</p>
                </div>
                <div className="space-y-2">
                  <p className="font-bold text-indigo-300">Foreign Key (Yabancı Anahtar):</p>
                  <p className="text-indigo-100">Başka bir tablonun Primary Key'ine referans veren kolondur. İlişkiyi kuran bağdır.</p>
                </div>
              </div>
            </div>

            {/* 1:1 */}
            <div className="relative pl-8 border-l-2 border-slate-200">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow-sm"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">1. Bire-Bir İlişki (1:1)</h3>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                Bir tablodaki bir kaydın, diğer tabloda <strong>sadece bir</strong> karşılığı vardır. 
                Genellikle güvenlik (şifreler, gizli bilgiler) veya performans (az kullanılan verileri ayırmak) için kullanılır.
              </p>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-4">
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-sm font-medium">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 w-full md:w-40 text-center">
                    <div className="text-xs text-indigo-600 font-bold mb-1">Tablo A</div>
                    Kullanıcılar
                    <div className="text-[10px] text-slate-400 mt-2">PK: UserID</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="h-px w-12 bg-indigo-300 hidden md:block"></div>
                    <div className="text-[10px] font-bold text-indigo-400">1 : 1</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 w-full md:w-40 text-center">
                    <div className="text-xs text-indigo-600 font-bold mb-1">Tablo B</div>
                    ProfilDetay
                    <div className="text-[10px] text-slate-400 mt-2">FK: UserID (Unique)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 1:N */}
            <div className="relative pl-8 border-l-2 border-slate-200">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow-sm"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">2. Bire-Çok İlişki (1:N)</h3>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                En yaygın ilişki türüdür. Bir tablodaki bir kayıt, diğer tabloda <strong>birden fazla</strong> kayıtla eşleşebilir. 
                <strong>Kural:</strong> Foreign Key her zaman "Çok" (N) olan tarafa eklenir.
              </p>
              <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 mb-4">
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-sm font-medium">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 w-full md:w-40 text-center">
                    <div className="text-xs text-indigo-600 font-bold mb-1">1 (Ana)</div>
                    Bölümler
                    <div className="text-[10px] text-slate-400 mt-2">Bilgisayar Müh.</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="h-px w-12 bg-indigo-300 hidden md:block"></div>
                    <div className="text-[10px] font-bold text-indigo-400">1 : N</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 w-full md:w-40 text-center">
                    <div className="text-xs text-indigo-600 font-bold mb-1">N (Bağımlı)</div>
                    Öğrenciler
                    <div className="text-[10px] text-slate-400 mt-2">Ali, Ayşe, Fatma...</div>
                  </div>
                </div>
              </div>
            </div>

            {/* N:N */}
            <div className="relative pl-8 border-l-2 border-slate-200">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow-sm"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">3. Çoka-Çok İlişki (N:N)</h3>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                İki tablodaki kayıtlar birbirleriyle birden fazla kez eşleşebilir. 
                Doğrudan kurulamaz, mutlaka bir <strong>Ara Tablo (Junction Table)</strong> gerekir.
              </p>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-medium">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex-1 text-center">
                    Öğrenciler
                  </div>
                  <ChevronRight className="w-4 h-4 text-indigo-400 rotate-90 md:rotate-0" />
                  <div className="bg-indigo-600 text-white p-4 rounded-xl shadow-lg flex-1 text-center">
                    <div className="text-[10px] font-bold opacity-70 mb-1">ARA TABLO</div>
                    OgrenciDersleri
                  </div>
                  <ChevronRight className="w-4 h-4 text-indigo-400 rotate-90 md:rotate-0" />
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex-1 text-center">
                    Dersler
                  </div>
                </div>
              </div>
            </div>

            {/* Öz-Yinelemeli İlişki */}
            <div className="relative pl-8 border-l-2 border-slate-200">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-amber-500 border-4 border-white shadow-sm"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">4. Öz-Yinelemeli İlişki (Self-Referencing)</h3>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                Bir tablonun kendi kendine ilişki kurmasıdır. En tipik örneği "Yönetici-Çalışan" ilişkisidir.
              </p>
              <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                <p className="text-xs font-bold text-amber-600 mb-2 uppercase">Örnek: Personel Tablosu</p>
                <p className="text-sm text-amber-800 italic mb-3">Her personelin bir yöneticisi vardır ve o yönetici de aslında bir personeldir.</p>
                <SQLCode>
                  <span className="column-name">PersonelID</span> <span className="keyword">INT PRIMARY KEY</span>,<br />
                  <span className="column-name">Ad</span> <span className="keyword">VARCHAR</span>(50),<br />
                  <span className="column-name">YoneticiID</span> <span className="keyword">INT</span>,<br />
                  <span className="keyword">FOREIGN KEY</span> (YoneticiID) <span className="keyword">REFERENCES</span> Personel(PersonelID)
                </SQLCode>
              </div>
            </div>

            {/* Referans Bütünlüğü */}
            <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100">
              <h3 className="text-lg font-bold text-rose-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" /> Referans Bütünlüğü (Referential Integrity)
              </h3>
              <p className="text-sm text-rose-800 mb-4">Ana tablodan bir kayıt silindiğinde veya güncellendiğinde bağlı kayıtların ne olacağını belirler:</p>
              <div className="grid md:grid-cols-3 gap-4 text-xs">
                <div className="bg-white p-4 rounded-xl border border-rose-200">
                  <div className="font-bold text-rose-600 mb-1">ON DELETE CASCADE</div>
                  Ana kayıt silinirse, ona bağlı tüm kayıtlar da <strong>otomatik silinir</strong>.
                </div>
                <div className="bg-white p-4 rounded-xl border border-rose-200">
                  <div className="font-bold text-rose-600 mb-1">ON DELETE SET NULL</div>
                  Ana kayıt silinirse, bağlı kayıtlardaki FK alanı <strong>NULL</strong> yapılır.
                </div>
                <div className="bg-white p-4 rounded-xl border border-rose-200">
                  <div className="font-bold text-rose-600 mb-1">ON DELETE RESTRICT</div>
                  Bağlı kayıtlar varken ana kaydın silinmesine <strong>izin vermez</strong> (Hata fırlatır).
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* 9. Uygulama Sorusu */}
        <SectionCard id="practice" title="Örnek Sınav Sorusu: İlişki Oluşturma" icon={<BookOpen />}>
          <div className="space-y-6">
            <div className="p-6 bg-slate-900 rounded-3xl text-slate-300 border border-slate-800">
              <h4 className="text-indigo-400 font-bold mb-3 flex items-center gap-2">
                <Info className="w-5 h-5" /> Soru:
              </h4>
              <p className="text-sm leading-relaxed">
                "Kütüphane" veri tabanı için <strong>Kitaplar</strong> ve <strong>Kategoriler</strong> tablolarını oluşturun. 
                Bir kitabın sadece bir kategorisi olabilir, bir kategoride ise birçok kitap bulunabilir. 
                İlişkiyi kurarken ana kayıt silindiğinde bağlı kayıtların da silinmesini sağlayın.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-slate-800">Çözüm Adımları:</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-500 uppercase">1. Ana Tablo (Kategoriler)</p>
                  <SQLCode>
                    <span className="keyword">CREATE TABLE</span> Kategoriler (<br />
                    &nbsp;&nbsp;KategoriID <span className="keyword">INT PRIMARY KEY</span>,<br />
                    &nbsp;&nbsp;KategoriAd <span className="keyword">VARCHAR</span>(50)<br />
                    );
                  </SQLCode>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-500 uppercase">2. Bağımlı Tablo (Kitaplar)</p>
                  <SQLCode>
                    <span className="keyword">CREATE TABLE</span> Kitaplar (<br />
                    &nbsp;&nbsp;KitapID <span className="keyword">INT PRIMARY KEY</span>,<br />
                    &nbsp;&nbsp;KitapAd <span className="keyword">VARCHAR</span>(100),<br />
                    &nbsp;&nbsp;KatID <span className="keyword">INT</span>,<br />
                    &nbsp;&nbsp;<span className="keyword">FOREIGN KEY</span> (KatID) <br />
                    &nbsp;&nbsp;<span className="keyword">REFERENCES</span> Kategoriler(KategoriID)<br />
                    &nbsp;&nbsp;<span className="keyword">ON DELETE CASCADE</span><br />
                    );
                  </SQLCode>
                </div>
              </div>
              <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div className="text-sm text-emerald-800">
                  <strong>Neden Kitaplar Tablosuna Ekledik?</strong> <br />
                  Çünkü ilişki 1:N (Bir kategori - Çok kitap). Kural gereği Foreign Key her zaman "Çok" tarafına yazılır.
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* 10. Kritik Hatalar */}
        <SectionCard id="mistakes" title="Sınavda Puan Kaybettiren Hatalar" icon={<AlertTriangle />}>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-red-50 rounded-2xl border border-red-100">
              <h4 className="font-bold text-red-900 mb-2">WHERE vs HAVING</h4>
              <p className="text-sm text-red-800">WHERE satırları (ham veriyi) filtreler. HAVING ise GROUP BY yapıldıktan sonra oluşan grupları filtreler. HAVING içinde COUNT, SUM gibi fonksiyonlar olur.</p>
            </div>
            <div className="p-6 bg-red-50 rounded-2xl border border-red-100">
              <h4 className="font-bold text-red-900 mb-2">Tırnak İşaretleri</h4>
              <p className="text-sm text-red-800">SQL'de metinler (VARCHAR) tek tırnak <code className="bg-red-200 px-1 rounded">' '</code> içine yazılır. Sayılar tırnaksız yazılır. Örn: <code className="bg-red-200 px-1 rounded">Ad = 'Ali'</code> vs <code className="bg-red-200 px-1 rounded">Yas = 20</code></p>
            </div>
            <div className="p-6 bg-red-50 rounded-2xl border border-red-100">
              <h4 className="font-bold text-red-900 mb-2">UPDATE/DELETE ve WHERE</h4>
              <p className="text-sm text-red-800">WHERE yazmazsanız tablodaki TÜM veriler silinir veya güncellenir. Sınavda kağıda mutlaka WHERE şartını yazın!</p>
            </div>
            <div className="p-6 bg-red-50 rounded-2xl border border-red-100">
              <h4 className="font-bold text-red-900 mb-2">LIKE Jokerleri</h4>
              <p className="text-sm text-red-800"><code className="bg-red-200 px-1 rounded">%</code>: Herhangi bir sayıda karakter (sıfır dahil). <code className="bg-red-200 px-1 rounded">_</code>: Sadece tek bir karakter.</p>
            </div>
          </div>
        </SectionCard>

        {/* Footer */}
        <footer className="mt-20 pt-12 border-t border-slate-200 text-center">
          <div className="flex justify-center gap-4 mb-6">
            <div className="bg-indigo-600 text-white p-4 rounded-full shadow-xl shadow-indigo-200">
              <BookOpen className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Sınavda Başarılar!</h3>
          <p className="text-slate-500 text-sm max-w-md mx-auto">Bu notlar temel SQL ve Veri Tabanı dersi müfredatına göre hazırlanmıştır. Birleştirme (JOIN) işlemleri dahil edilmemiştir.</p>
        </footer>
      </main>

      {/* Mobile Nav Toggle / Floating Button */}
      <div className="fixed bottom-8 right-8 lg:hidden">
        <button className="bg-indigo-600 text-white p-4 rounded-full shadow-2xl">
          <Layers className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
