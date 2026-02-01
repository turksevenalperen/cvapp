"use client"

import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"

const TechMarketProjeRaporu: React.FC = () => {
  const handleDownload = () => {
    window.print()
  }

  return (
    <div className="max-w-[900px] mx-auto p-6 bg-white text-black">
      {/* Print and Download buttons */}
      <div className="flex justify-end gap-2 mb-4 print:hidden">
        <Button variant="outline" onClick={() => window.print()}>
          Yazdır / PDF Kaydet
        </Button>
        <Button onClick={handleDownload}>
          <Download className="mr-2 h-4 w-4" /> PDF İndir
        </Button>
      </div>

      {/* Header */}
      <div className="text-center mb-6 border-b-2 border-gray-400 pb-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">TechMarket E-Ticaret Platformu</h1>
        <h2 className="text-xl text-gray-600">Veritabanı Tasarımı ve Geliştirme Projesi</h2>
      </div>

      {/* ADIM 1: SENARYO */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">
          ADIM 1: SENARYO
        </h2>
        
        <div className="bg-gray-50 p-4 rounded-lg mb-4">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">E-Ticaret Platformu: "TechMarket"</h3>
          <p className="text-gray-700 mb-3">
            TechMarket, kullanıcıların elektronik ürün alıp satabileceği bir online pazar yeridir. 
            Platform iki tip kullanıcıya hizmet verir: Alıcılar ve Satıcılar.
          </p>
        </div>

        <h4 className="text-lg font-semibold mb-3">Sistem Özellikleri:</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="border border-gray-300 p-4 rounded">
            <h5 className="font-bold text-gray-700 mb-2">1. Kullanıcı Yönetimi</h5>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Email ve şifre ile kayıt</li>
              <li>Hem alıcı hem satıcı olabilir</li>
              <li>Profil bilgileri (ad, soyad, telefon, adres)</li>
            </ul>
          </div>
          
          <div className="border border-gray-300 p-4 rounded">
            <h5 className="font-bold text-gray-700 mb-2">2. Ürün Yönetimi</h5>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Satıcılar ürün ekler</li>
              <li>Kategorilere ayrılır</li>
              <li>Stok miktarı takibi</li>
            </ul>
          </div>
          
          <div className="border border-gray-300 p-4 rounded">
            <h5 className="font-bold text-gray-700 mb-2">3. Sipariş Sistemi</h5>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Sepete ürün ekleme</li>
              <li>Sipariş oluşturma</li>
              <li>Durum takibi</li>
            </ul>
          </div>
          
          <div className="border border-gray-300 p-4 rounded">
            <h5 className="font-bold text-gray-700 mb-2">4. Kısıtlamalar</h5>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Sepette max 10 ürün</li>
              <li>Min sipariş: 50 TL</li>
              <li>Otomatik stok kontrolü</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ADIM 2: DEĞIŞKENLER VE NİTELİKLER */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-blue-700 border-b border-gray-300 pb-2 mb-4">
          ADIM 2: DEĞIŞKENLER VE NİTELİKLER (5p)
        </h2>

        {/* USER Tablosu */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-green-700 mb-2">1. KULLANICI (User)</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-400 text-sm">
              <thead className="bg-green-100">
                <tr>
                  <th className="border border-gray-400 px-3 py-2 text-left">Özellik</th>
                  <th className="border border-gray-400 px-3 py-2 text-left">Tip</th>
                  <th className="border border-gray-400 px-3 py-2 text-left">Kısıtlamalar</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-gray-400 px-3 py-1">user_id (PK)</td><td className="border border-gray-400 px-3 py-1">INT</td><td className="border border-gray-400 px-3 py-1">AUTO_INCREMENT</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">email</td><td className="border border-gray-400 px-3 py-1">VARCHAR(100)</td><td className="border border-gray-400 px-3 py-1">UNIQUE, NOT NULL</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">password</td><td className="border border-gray-400 px-3 py-1">VARCHAR(255)</td><td className="border border-gray-400 px-3 py-1">NOT NULL</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">first_name</td><td className="border border-gray-400 px-3 py-1">VARCHAR(50)</td><td className="border border-gray-400 px-3 py-1">NOT NULL</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">last_name</td><td className="border border-gray-400 px-3 py-1">VARCHAR(50)</td><td className="border border-gray-400 px-3 py-1">NOT NULL</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">phone</td><td className="border border-gray-400 px-3 py-1">VARCHAR(20)</td><td className="border border-gray-400 px-3 py-1">-</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">address</td><td className="border border-gray-400 px-3 py-1">TEXT</td><td className="border border-gray-400 px-3 py-1">-</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">user_type</td><td className="border border-gray-400 px-3 py-1">ENUM</td><td className="border border-gray-400 px-3 py-1">'ALICI', 'SATICI', 'HER_IKISI'</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CATEGORY Tablosu */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-green-700 mb-2">2. KATEGORİ (Category)</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-400 text-sm">
              <thead className="bg-green-100">
                <tr>
                  <th className="border border-gray-400 px-3 py-2 text-left">Özellik</th>
                  <th className="border border-gray-400 px-3 py-2 text-left">Tip</th>
                  <th className="border border-gray-400 px-3 py-2 text-left">Kısıtlamalar</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-gray-400 px-3 py-1">category_id (PK)</td><td className="border border-gray-400 px-3 py-1">INT</td><td className="border border-gray-400 px-3 py-1">AUTO_INCREMENT</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">name</td><td className="border border-gray-400 px-3 py-1">VARCHAR(50)</td><td className="border border-gray-400 px-3 py-1">UNIQUE, NOT NULL</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">description</td><td className="border border-gray-400 px-3 py-1">TEXT</td><td className="border border-gray-400 px-3 py-1">-</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">created_at</td><td className="border border-gray-400 px-3 py-1">TIMESTAMP</td><td className="border border-gray-400 px-3 py-1">DEFAULT CURRENT_TIMESTAMP</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* PRODUCT Tablosu */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-green-700 mb-2">3. ÜRÜN (Product)</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-400 text-sm">
              <thead className="bg-green-100">
                <tr>
                  <th className="border border-gray-400 px-3 py-2 text-left">Özellik</th>
                  <th className="border border-gray-400 px-3 py-2 text-left">Tip</th>
                  <th className="border border-gray-400 px-3 py-2 text-left">Kısıtlamalar</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-gray-400 px-3 py-1">product_id (PK)</td><td className="border border-gray-400 px-3 py-1">INT</td><td className="border border-gray-400 px-3 py-1">AUTO_INCREMENT</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">seller_id (FK)</td><td className="border border-gray-400 px-3 py-1">INT</td><td className="border border-gray-400 px-3 py-1">NOT NULL → User(user_id)</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">category_id (FK)</td><td className="border border-gray-400 px-3 py-1">INT</td><td className="border border-gray-400 px-3 py-1">NOT NULL → Category(category_id)</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">name</td><td className="border border-gray-400 px-3 py-1">VARCHAR(100)</td><td className="border border-gray-400 px-3 py-1">NOT NULL</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">price</td><td className="border border-gray-400 px-3 py-1">DECIMAL(10,2)</td><td className="border border-gray-400 px-3 py-1">NOT NULL, CHECK(price {">"} 0)</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">stock</td><td className="border border-gray-400 px-3 py-1">INT</td><td className="border border-gray-400 px-3 py-1">DEFAULT 0, CHECK(stock {">="} 0)</td></tr>
                <tr><td className="border border-gray-400 px-3 py-1">is_active</td><td className="border border-gray-400 px-3 py-1">BOOLEAN</td><td className="border border-gray-400 px-3 py-1">DEFAULT TRUE</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Diğer tablolar için benzer yapı */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-gray-200 p-3 rounded bg-gray-50">
            <h4 className="font-bold text-gray-700 mb-2">4. SEPET (Cart)</h4>
            <ul className="text-sm space-y-1">
              <li>• cart_id (PK) - INT</li>
              <li>• user_id (FK) - INT → User</li>
              <li>• created_at, updated_at</li>
            </ul>
          </div>
          
          <div className="border border-gray-200 p-3 rounded bg-gray-50">
            <h4 className="font-bold text-gray-700 mb-2">5. SEPET_ÜRÜN (CartItem)</h4>
            <ul className="text-sm space-y-1">
              <li>• cart_item_id (PK) - INT</li>
              <li>• cart_id (FK), product_id (FK)</li>
              <li>• quantity - INT</li>
            </ul>
          </div>
          
          <div className="border border-gray-200 p-3 rounded bg-gray-50">
            <h4 className="font-bold text-gray-700 mb-2">6. SİPARİŞ (Order)</h4>
            <ul className="text-sm space-y-1">
              <li>• order_id (PK) - INT</li>
              <li>• user_id (FK) - INT → User</li>
              <li>• total_amount, status</li>
            </ul>
          </div>
          
          <div className="border border-gray-200 p-3 rounded bg-gray-50">
            <h4 className="font-bold text-gray-700 mb-2">7. SİPARİŞ_DETAY (OrderItem)</h4>
            <ul className="text-sm space-y-1">
              <li>• order_item_id (PK) - INT</li>
              <li>• order_id (FK), product_id (FK)</li>
              <li>• quantity, price_at_purchase</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ADIM 3: VARLIKLAR ARASI İLİŞKİLER */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-blue-700 border-b border-gray-300 pb-2 mb-4">
          ADIM 3: VARLIKLAR ARASI İLİŞKİLER (5p)
        </h2>

        <div className="overflow-x-auto mb-4">
          <table className="w-full border-collapse border border-gray-400 text-sm">
            <thead className="bg-purple-100">
              <tr>
                <th className="border border-gray-400 px-4 py-2 text-left">İlişki</th>
                <th className="border border-gray-400 px-4 py-2 text-left">Kardinalite</th>
                <th className="border border-gray-400 px-4 py-2 text-left">Foreign Key</th>
                <th className="border border-gray-400 px-4 py-2 text-left">Açıklama</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-400 px-4 py-2">KULLANICI - ÜRÜN</td>
                <td className="border border-gray-400 px-4 py-2">1:N</td>
                <td className="border border-gray-400 px-4 py-2">Product.seller_id → User.user_id</td>
                <td className="border border-gray-400 px-4 py-2">Satıcı birden fazla ürün ekleyebilir</td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2">KATEGORİ - ÜRÜN</td>
                <td className="border border-gray-400 px-4 py-2">1:N</td>
                <td className="border border-gray-400 px-4 py-2">Product.category_id → Category.category_id</td>
                <td className="border border-gray-400 px-4 py-2">Kategori birden fazla ürün içerir</td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2">KULLANICI - SEPET</td>
                <td className="border border-gray-400 px-4 py-2">1:1</td>
                <td className="border border-gray-400 px-4 py-2">Cart.user_id → User.user_id (UNIQUE)</td>
                <td className="border border-gray-400 px-4 py-2">Her kullanıcının bir sepeti vardır</td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2">SEPET - SEPET_ÜRÜN</td>
                <td className="border border-gray-400 px-4 py-2">1:N</td>
                <td className="border border-gray-400 px-4 py-2">CartItem.cart_id → Cart.cart_id</td>
                <td className="border border-gray-400 px-4 py-2">Sepet birden fazla ürün içerebilir</td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2">KULLANICI - SİPARİŞ</td>
                <td className="border border-gray-400 px-4 py-2">1:N</td>
                <td className="border border-gray-400 px-4 py-2">Order.user_id → User.user_id</td>
                <td className="border border-gray-400 px-4 py-2">Kullanıcı birden fazla sipariş verebilir</td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2">SİPARİŞ - SİPARİŞ_DETAY</td>
                <td className="border border-gray-400 px-4 py-2">1:N</td>
                <td className="border border-gray-400 px-4 py-2">OrderItem.order_id → Order.order_id</td>
                <td className="border border-gray-400 px-4 py-2">Sipariş birden fazla ürün içerebilir</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ADIM 4: ER DİYAGRAMI */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">
          ADIM 4: ER DİYAGRAMI
        </h2>
        
        <div className="bg-white border border-gray-300 p-4 rounded-lg">
          <img 
            src="/Er.PNG" 
            alt="TechMarket E-ticaret Veritabanı ER Diyagramı" 
            className="w-full h-auto max-w-4xl mx-auto rounded border shadow-sm"
          />
          <p className="text-center text-sm text-gray-600 mt-3 italic">
            Şekil 1: TechMarket E-ticaret Veritabanı ER Diyagramı (Varlıklar, İlişkiler ve Kardinaliteleri)
          </p>
        </div>
      </section>

      {/* ADIM 5: MANTIKSAL ŞEMA */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">
          ADIM 5: MANTIKSAL ŞEMA
        </h2>

        <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm space-y-2">
          <div className="text-green-700 font-bold">USER(user_id, email, password, first_name, last_name, phone, address, user_type, created_at)</div>
          <div className="text-gray-600 pl-4">PK: user_id | UK: email</div>
          
          <div className="text-green-700 font-bold">CATEGORY(category_id, name, description, created_at)</div>
          <div className="text-gray-600 pl-4">PK: category_id | UK: name</div>

          <div className="text-green-700 font-bold">PRODUCT(product_id, seller_id, category_id, name, description, price, stock, image_url, is_active, created_at, updated_at)</div>
          <div className="text-gray-600 pl-4">PK: product_id | FK: seller_id → USER(user_id), category_id → CATEGORY(category_id)</div>

          <div className="text-green-700 font-bold">CART(cart_id, user_id, created_at, updated_at)</div>
          <div className="text-gray-600 pl-4">PK: cart_id | FK: user_id → USER(user_id) | UK: user_id</div>

          <div className="text-green-700 font-bold">CART_ITEM(cart_item_id, cart_id, product_id, quantity, added_at)</div>
          <div className="text-gray-600 pl-4">PK: cart_item_id | FK: cart_id → CART(cart_id), product_id → PRODUCT(product_id)</div>

          <div className="text-green-700 font-bold">ORDER(order_id, user_id, total_amount, status, shipping_address, order_date, updated_at)</div>
          <div className="text-gray-600 pl-4">PK: order_id | FK: user_id → USER(user_id)</div>

          <div className="text-green-700 font-bold">ORDER_ITEM(order_item_id, order_id, product_id, quantity, price_at_purchase, subtotal)</div>
          <div className="text-gray-600 pl-4">PK: order_item_id | FK: order_id → ORDER(order_id), product_id → PRODUCT(product_id)</div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-50 border border-green-200 p-3 rounded">
            <h4 className="font-bold text-green-700">1. Normal Form (1NF)</h4>
            <p className="text-sm">✓ Tüm alanlar atomik değerler içerir</p>
            <p className="text-sm">✓ Tekrarlı gruplar yok</p>
          </div>
          <div className="bg-green-50 border border-green-200 p-3 rounded">
            <h4 className="font-bold text-green-700">2. Normal Form (2NF)</h4>
            <p className="text-sm">✓ 1NF sağlanmış</p>
            <p className="text-sm">✓ Tam bağımlılık var</p>
          </div>
          <div className="bg-green-50 border border-green-200 p-3 rounded">
            <h4 className="font-bold text-green-700">3. Normal Form (3NF)</h4>
            <p className="text-sm">✓ 2NF sağlanmış</p>
            <p className="text-sm">✓ Geçişken bağımlılık yok</p>
          </div>
        </div>
      </section>

      {/* ADIM 6: FİZİKSEL YAPI */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">
          ADIM 6: FİZİKSEL YAPI (MySQL) (30p)
        </h2>

        <h3 className="text-lg font-semibold text-green-700 mb-3">6.1 Tabloların Yapısı (10p)</h3>
        
        <div className="bg-black text-green-400 p-4 rounded font-mono text-sm mb-4">
          <div>mysql&gt; SHOW TABLES;</div>
          <div>+----------------+</div>
          <div>| Tables_in_db   |</div>
          <div>+----------------+</div>
          <div>| cart           |</div>
          <div>| cart_item      |</div>
          <div>| category       |</div>
          <div>| order          |</div>
          <div>| order_item     |</div>
          <div>| product        |</div>
          <div>| user           |</div>
          <div>+----------------+</div>
        </div>

        {/* USER tablosu detayı */}
        <div className="mb-4">
          <h4 className="font-bold text-purple-700 mb-2">USER Tablosu Yapısı:</h4>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-400 text-xs">
              <thead className="bg-purple-100">
                <tr>
                  <th className="border border-gray-400 px-2 py-1">Field</th>
                  <th className="border border-gray-400 px-2 py-1">Type</th>
                  <th className="border border-gray-400 px-2 py-1">Null</th>
                  <th className="border border-gray-400 px-2 py-1">Key</th>
                  <th className="border border-gray-400 px-2 py-1">Default</th>
                  <th className="border border-gray-400 px-2 py-1">Extra</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-gray-400 px-2 py-1">user_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">PRI</td><td className="border border-gray-400 px-2 py-1">-</td><td className="border border-gray-400 px-2 py-1">auto_increment</td></tr>
                <tr><td className="border border-gray-400 px-2 py-1">email</td><td className="border border-gray-400 px-2 py-1">varchar(255)</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">UNI</td><td className="border border-gray-400 px-2 py-1">-</td><td className="border border-gray-400 px-2 py-1">-</td></tr>
                <tr><td className="border border-gray-400 px-2 py-1">first_name</td><td className="border border-gray-400 px-2 py-1">varchar(255)</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">-</td><td className="border border-gray-400 px-2 py-1">-</td><td className="border border-gray-400 px-2 py-1">-</td></tr>
                <tr><td className="border border-gray-400 px-2 py-1">user_type</td><td className="border border-gray-400 px-2 py-1">enum('ALICI','HER_IKISI','SATICI')</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">-</td><td className="border border-gray-400 px-2 py-1">-</td><td className="border border-gray-400 px-2 py-1">-</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-green-700 mb-3">6.2 Foreign Key İlişkileri (10p)</h3>
        
        <div className="overflow-x-auto mb-4">
          <table className="w-full border-collapse border border-gray-400 text-xs">
            <thead className="bg-red-100">
              <tr>
                <th className="border border-gray-400 px-3 py-2">Tablo</th>
                <th className="border border-gray-400 px-3 py-2">Column</th>
                <th className="border border-gray-400 px-3 py-2">Constraint</th>
                <th className="border border-gray-400 px-3 py-2">Referenced Table</th>
                <th className="border border-gray-400 px-3 py-2">Referenced Column</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-400 px-3 py-1">cart</td><td className="border border-gray-400 px-3 py-1">user_id</td><td className="border border-gray-400 px-3 py-1">cart_ibfk_1</td><td className="border border-gray-400 px-3 py-1">user</td><td className="border border-gray-400 px-3 py-1">user_id</td></tr>
              <tr><td className="border border-gray-400 px-3 py-1">cart_item</td><td className="border border-gray-400 px-3 py-1">cart_id</td><td className="border border-gray-400 px-3 py-1">cart_item_ibfk_1</td><td className="border border-gray-400 px-3 py-1">cart</td><td className="border border-gray-400 px-3 py-1">cart_id</td></tr>
              <tr><td className="border border-gray-400 px-3 py-1">cart_item</td><td className="border border-gray-400 px-3 py-1">product_id</td><td className="border border-gray-400 px-3 py-1">cart_item_ibfk_2</td><td className="border border-gray-400 px-3 py-1">product</td><td className="border border-gray-400 px-3 py-1">product_id</td></tr>
              <tr><td className="border border-gray-400 px-3 py-1">product</td><td className="border border-gray-400 px-3 py-1">seller_id</td><td className="border border-gray-400 px-3 py-1">FK_seller</td><td className="border border-gray-400 px-3 py-1">user</td><td className="border border-gray-400 px-3 py-1">user_id</td></tr>
              <tr><td className="border border-gray-400 px-3 py-1">product</td><td className="border border-gray-400 px-3 py-1">category_id</td><td className="border border-gray-400 px-3 py-1">FK_category</td><td className="border border-gray-400 px-3 py-1">category</td><td className="border border-gray-400 px-3 py-1">category_id</td></tr>
              <tr><td className="border border-gray-400 px-3 py-1">order</td><td className="border border-gray-400 px-3 py-1">user_id</td><td className="border border-gray-400 px-3 py-1">FK_order_user</td><td className="border border-gray-400 px-3 py-1">user</td><td className="border border-gray-400 px-3 py-1">user_id</td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-lg font-semibold text-green-700 mb-3">6.3 Constraint Kullanımı (10p)</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-yellow-50 border border-yellow-200 p-3 rounded">
            <h4 className="font-bold text-yellow-700 mb-2">Primary Key Constraints</h4>
            <ul className="text-sm space-y-1">
              <li>✓ user.user_id</li>
              <li>✓ product.product_id</li>
              <li>✓ order.order_id</li>
              <li>✓ category.category_id</li>
            </ul>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 p-3 rounded">
            <h4 className="font-bold text-yellow-700 mb-2">Unique Constraints</h4>
            <ul className="text-sm space-y-1">
              <li>✓ user.email</li>
              <li>✓ category.name</li>
              <li>✓ cart.user_id</li>
            </ul>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 p-3 rounded">
            <h4 className="font-bold text-yellow-700 mb-2">Check Constraints</h4>
            <ul className="text-sm space-y-1">
              <li>✓ price {">"}  0</li>
              <li>✓ stock {">="} 0</li>
              <li>✓ quantity {">"}  0</li>
              <li>✓ total_amount {">="} 50</li>
            </ul>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 p-3 rounded">
            <h4 className="font-bold text-yellow-700 mb-2">Not Null Constraints</h4>
            <ul className="text-sm space-y-1">
              <li>✓ email, password</li>
              <li>✓ name, price</li>
              <li>✓ user_id (foreign keys)</li>
            </ul>
          </div>
        </div>

        {/* Örnek Veriler */}
        <h4 className="text-lg font-semibold text-green-700 mb-3 mt-6">Örnek Veriler:</h4>
        
        <div className="bg-gray-50 p-4 rounded mb-4">
          <h5 className="font-bold mb-2">SELECT * FROM user LIMIT 3;</h5>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-400 text-xs">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border border-gray-400 px-2 py-1">user_id</th>
                  <th className="border border-gray-400 px-2 py-1">email</th>
                  <th className="border border-gray-400 px-2 py-1">first_name</th>
                  <th className="border border-gray-400 px-2 py-1">user_type</th>
                  <th className="border border-gray-400 px-2 py-1">phone</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-gray-400 px-2 py-1">1</td><td className="border border-gray-400 px-2 py-1">Deneme@gmail.com</td><td className="border border-gray-400 px-2 py-1">deneme</td><td className="border border-gray-400 px-2 py-1">SATICI</td><td className="border border-gray-400 px-2 py-1">05530202873</td></tr>
                <tr><td className="border border-gray-400 px-2 py-1">2</td><td className="border border-gray-400 px-2 py-1">test@gmail.com</td><td className="border border-gray-400 px-2 py-1">test</td><td className="border border-gray-400 px-2 py-1">SATICI</td><td className="border border-gray-400 px-2 py-1">05530202872</td></tr>
                <tr><td className="border border-gray-400 px-2 py-1">4</td><td className="border border-gray-400 px-2 py-1">admin@gmail.com</td><td className="border border-gray-400 px-2 py-1">admin</td><td className="border border-gray-400 px-2 py-1">HER_IKISI</td><td className="border border-gray-400 px-2 py-1">05530202875</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Diğer Tabloların DESCRIBE Sonuçları */}
        <div className="mt-8">
          <h3 className="text-lg font-bold text-gray-700 mb-4">Diğer Tabloların Yapısı</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* PRODUCT Tablosu */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-700 mb-3">PRODUCT Tablosu</h4>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-400 px-2 py-1">Field</th>
                      <th className="border border-gray-400 px-2 py-1">Type</th>
                      <th className="border border-gray-400 px-2 py-1">Null</th>
                      <th className="border border-gray-400 px-2 py-1">Key</th>
                      <th className="border border-gray-400 px-2 py-1">Extra</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-gray-400 px-2 py-1">product_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">PRI</td><td className="border border-gray-400 px-2 py-1">auto_increment</td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">seller_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">MUL</td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">category_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">MUL</td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">name</td><td className="border border-gray-400 px-2 py-1">varchar(255)</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">price</td><td className="border border-gray-400 px-2 py-1">decimal(38,2)</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">stock</td><td className="border border-gray-400 px-2 py-1">int</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1"></td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* CATEGORY Tablosu */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-700 mb-3">CATEGORY Tablosu</h4>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-400 px-2 py-1">Field</th>
                      <th className="border border-gray-400 px-2 py-1">Type</th>
                      <th className="border border-gray-400 px-2 py-1">Null</th>
                      <th className="border border-gray-400 px-2 py-1">Key</th>
                      <th className="border border-gray-400 px-2 py-1">Extra</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-gray-400 px-2 py-1">category_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">PRI</td><td className="border border-gray-400 px-2 py-1">auto_increment</td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">name</td><td className="border border-gray-400 px-2 py-1">varchar(255)</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">UNI</td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">description</td><td className="border border-gray-400 px-2 py-1">text</td><td className="border border-gray-400 px-2 py-1">YES</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">created_at</td><td className="border border-gray-400 px-2 py-1">datetime(6)</td><td className="border border-gray-400 px-2 py-1">YES</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1"></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* ORDER Tablosu */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-700 mb-3">ORDER Tablosu</h4>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-400 px-2 py-1">Field</th>
                      <th className="border border-gray-400 px-2 py-1">Type</th>
                      <th className="border border-gray-400 px-2 py-1">Null</th>
                      <th className="border border-gray-400 px-2 py-1">Key</th>
                      <th className="border border-gray-400 px-2 py-1">Extra</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-gray-400 px-2 py-1">order_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">PRI</td><td className="border border-gray-400 px-2 py-1">auto_increment</td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">user_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">MUL</td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">total_amount</td><td className="border border-gray-400 px-2 py-1">decimal(38,2)</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">status</td><td className="border border-gray-400 px-2 py-1">enum</td><td className="border border-gray-400 px-2 py-1">YES</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">shipping_address</td><td className="border border-gray-400 px-2 py-1">text</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1"></td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* ORDER_ITEM Tablosu */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-700 mb-3">ORDER_ITEM Tablosu</h4>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-400 px-2 py-1">Field</th>
                      <th className="border border-gray-400 px-2 py-1">Type</th>
                      <th className="border border-gray-400 px-2 py-1">Null</th>
                      <th className="border border-gray-400 px-2 py-1">Key</th>
                      <th className="border border-gray-400 px-2 py-1">Extra</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-gray-400 px-2 py-1">order_item_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">PRI</td><td className="border border-gray-400 px-2 py-1">auto_increment</td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">order_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">MUL</td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">product_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">MUL</td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">quantity</td><td className="border border-gray-400 px-2 py-1">int</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">price_at_purchase</td><td className="border border-gray-400 px-2 py-1">decimal(38,2)</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">subtotal</td><td className="border border-gray-400 px-2 py-1">decimal(38,2)</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1"></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* CART Tablosu */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-700 mb-3">CART Tablosu</h4>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-400 px-2 py-1">Field</th>
                      <th className="border border-gray-400 px-2 py-1">Type</th>
                      <th className="border border-gray-400 px-2 py-1">Null</th>
                      <th className="border border-gray-400 px-2 py-1">Key</th>
                      <th className="border border-gray-400 px-2 py-1">Extra</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-gray-400 px-2 py-1">cart_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">PRI</td><td className="border border-gray-400 px-2 py-1">auto_increment</td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">user_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">UNI</td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">created_at</td><td className="border border-gray-400 px-2 py-1">timestamp</td><td className="border border-gray-400 px-2 py-1">YES</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1">DEFAULT_GENERATED</td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">updated_at</td><td className="border border-gray-400 px-2 py-1">timestamp</td><td className="border border-gray-400 px-2 py-1">YES</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1">DEFAULT_GENERATED</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* CART_ITEM Tablosu */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-700 mb-3">CART_ITEM Tablosu</h4>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-400 px-2 py-1">Field</th>
                      <th className="border border-gray-400 px-2 py-1">Type</th>
                      <th className="border border-gray-400 px-2 py-1">Null</th>
                      <th className="border border-gray-400 px-2 py-1">Key</th>
                      <th className="border border-gray-400 px-2 py-1">Extra</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-gray-400 px-2 py-1">cart_item_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">PRI</td><td className="border border-gray-400 px-2 py-1">auto_increment</td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">cart_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">MUL</td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">product_id</td><td className="border border-gray-400 px-2 py-1">bigint</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1">MUL</td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">quantity</td><td className="border border-gray-400 px-2 py-1">int</td><td className="border border-gray-400 px-2 py-1">NO</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1"></td></tr>
                    <tr><td className="border border-gray-400 px-2 py-1">added_at</td><td className="border border-gray-400 px-2 py-1">timestamp</td><td className="border border-gray-400 px-2 py-1">YES</td><td className="border border-gray-400 px-2 py-1"></td><td className="border border-gray-400 px-2 py-1">DEFAULT_GENERATED</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ADIM 7: RESİMLER */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">
          ADIM 7: UYGULAMA EKRAN GÖRÜNTÜLERİ
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Resim Alanı 1 */}
          <div className="bg-white border border-gray-300 p-3 rounded-lg">
            <img 
              src="/Giris.PNG" 
              alt="TechMarket Giriş Ekranı" 
              className="w-full h-auto rounded border shadow-sm"
            />
            <div className="text-center mt-2">
              <h4 className="font-semibold text-gray-700">Giriş Ekranı</h4>
              <p className="text-sm text-gray-600">Kullanıcı giriş formu</p>
            </div>
          </div>

          {/* Resim Alanı 2 */}
          <div className="bg-white border border-gray-300 p-3 rounded-lg">
            <img 
              src="/Kayıt.PNG" 
              alt="TechMarket Kayıt Ekranı" 
              className="w-full h-auto rounded border shadow-sm"
            />
            <div className="text-center mt-2">
              <h4 className="font-semibold text-gray-700">Kayıt Ekranı</h4>
              <p className="text-sm text-gray-600">Yeni hesap oluşturma formu</p>
            </div>
          </div>

          {/* Resim Alanı 3 */}
          <div className="bg-white border border-gray-300 p-3 rounded-lg">
            <img 
              src="/Anasayfa.PNG" 
              alt="TechMarket Ana Sayfa" 
              className="w-full h-auto rounded border shadow-sm"
            />
            <div className="text-center mt-2">
              <h4 className="font-semibold text-gray-700">Ana Sayfa</h4>
              <p className="text-sm text-gray-600">Ürün listesi ve kategoriler</p>
            </div>
          </div>

          {/* Resim Alanı 4 */}
          <div className="bg-white border border-gray-300 p-3 rounded-lg">
            <img 
              src="/ürünekle.PNG" 
              alt="TechMarket Ürün Ekleme" 
              className="w-full h-auto rounded border shadow-sm"
            />
            <div className="text-center mt-2">
              <h4 className="font-semibold text-gray-700">Ürün Ekleme</h4>
              <p className="text-sm text-gray-600">Yeni ürün ekleme formu</p>
            </div>
          </div>

          {/* Resim Alanı 5 */}
          <div className="bg-white border border-gray-300 p-3 rounded-lg">
            <img 
              src="/sepet.PNG" 
              alt="TechMarket Sepet" 
              className="w-full h-auto rounded border shadow-sm"
            />
            <div className="text-center mt-2">
              <h4 className="font-semibold text-gray-700">Sepet</h4>
              <p className="text-sm text-gray-600">Alışveriş sepeti ve toplam</p>
            </div>
          </div>

          {/* Resim Alanı 6 */}
          <div className="bg-white border border-gray-300 p-3 rounded-lg">
            <img 
              src="/sıparişler.PNG" 
              alt="TechMarket Siparişler" 
              className="w-full h-auto rounded border shadow-sm"
            />
            <div className="text-center mt-2">
              <h4 className="font-semibold text-gray-700">Siparişlerim</h4>
              <p className="text-sm text-gray-600">Sipariş geçmişi ve durumu</p>
            </div>
          </div>

          {/* Resim Alanı 7 */}
          <div className="bg-white border border-gray-300 p-3 rounded-lg md:col-span-2">
            <img 
              src="/onay.PNG" 
              alt="TechMarket Sipariş Onay" 
              className="w-full h-auto max-w-2xl mx-auto rounded border shadow-sm"
            />
            <div className="text-center mt-2">
              <h4 className="font-semibold text-gray-700">Sipariş Yönetimi</h4>
              <p className="text-sm text-gray-600">Sipariş onay ve iptal işlemleri</p>
            </div>
          </div>
        </div>
      </section>

      {/* ADIM 8: VİDEO DEMO */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">
          ADIM 8: VİDEO DEMO
        </h2>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Proje Tanıtım Videosu</h3>
          
          <div className="bg-white border-2 border-dashed border-gray-400 p-6 rounded-lg text-center mb-4">
            <div className="text-gray-600 mb-4">
              <svg className="w-16 h-16 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <h4 className="text-lg font-semibold text-gray-700">Video Demo Alanı</h4>
              <p className="text-gray-600 mt-2">Proje tanıtım videosu buraya eklenecek</p>
            </div>
            
            <div className="text-left bg-gray-50 p-4 rounded border">
              <p className="text-sm text-gray-600 font-medium mb-2">📹 Video İçeriği:</p>
              <ul className="text-sm text-gray-600 space-y-1 ml-4">
                <li>• Veritabanı yapısının gösterimi</li>
                <li>• Backend API testleri</li>
                <li>• Frontend kullanımı ve özellikleri</li>
                <li>• Sipariş durumu yönetimi</li>
                <li>• Constraint testleri</li>
                <li>• Kullanıcı senaryoları</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="bg-gray-100 p-3 rounded">
              <span className="font-semibold text-gray-700">Video Linki:</span>
              <p className="text-gray-600 mt-1">[YouTube linkini buraya ekleyiniz]</p>
            </div>
            <div className="bg-gray-100 p-3 rounded">
              <span className="font-semibold text-gray-700">Video Süresi:</span>
              <p className="text-gray-600 mt-1">Yaklaşık 8-10 dakika</p>
            </div>
          </div>

          <div className="mt-4 p-3 bg-gray-100 border border-gray-300 rounded">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Not:</span> Video hazırlandıktan sonra YouTube linki yukarıdaki alana eklenecektir.
            </p>
          </div>
        </div>
      </section>

     
      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          @page {
            margin: 0.8cm;
            size: A4;
          }
          html, body {
            background: white !important;
            color: black !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .print\\:hidden {
            display: none !important;
          }
          * {
            box-shadow: none !important;
          }
          table {
            page-break-inside: auto !important;
          }
          tr {
            page-break-inside: avoid !important;
            page-break-after: auto !important;
          }
          thead {
            display: table-header-group !important;
          }
          section {
            page-break-inside: avoid !important;
          }
        }
      `}</style>
    </div>
  )
}

export default TechMarketProjeRaporu