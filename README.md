yapmış olduğum uygulama tasarım ve kodlama aşamasından geçmiş bir projedir. Uygulamayı, modern bir not alma aracından beklenen kriterlere  göre geliştirmeyi hedefledim.(hız tutarlılık vb.)

Uygulama Nasıl Çalışıyor?
Uygulama temel olarak 3 ana ekran ve bu ekranlar arasındaki dinamik veri trafiği üzerine kurulmuştur:

Ana Ekran (Home): Uygulama açıldığında kullanıcıyı karşılayan merkezdir. useState ile yönetilen bir not listesini FlatList bileşeniyle performanslı bir şekilde ekrana basar. Eğer liste boşsa, özel olarak tasarlanmış "Empty State" görseli devreye girer.

Not Ekleme (Add Note): Sağ alttaki buton (FAB) ile erişilir. Kullanıcıdan başlık ve içerik alır. "KAYDET" butonuna basıldığında, veriler bir obje haline getirilerek navigasyon parametreleri aracılığıyla ana ekrana geri gönderilir.

Not Detay (Detail): Listeden bir nota tıklandığında açılır. Burada notun tam metni okunabilir. Altta bulunan "NOTU SİL" butonu, ilgili notun unique id değerini yakalar ve ana listeden temizlenmesi komutunu vererek kullanıcıyı ana ekrana geri döndürür.

Tasarım ve UX Kararları
Tasarımda iPhone 14/15 Pro standartları baz alınmış ve tasarımlar bu telefonlar için özelleştirilmiştir.:

X:20 Spacing: Uygulama genelinde 20px kenar boşluğu kullanmış olup içeriğin ekran kenarlarına sıkışmasını engelleyip, nefes alan bir tasarım oluşturduğumu düşünmekteyim.

Bileşen Tutarlılığı: Tüm buton ve kartlarda 12px Radius (köşe yuvarlığı) kullanılarak modern bir görsel dil birliği sağlanmıştır.

Görsel Hiyerarşi: Önemli aksiyonlar (Ekleme/Kaydetme) için lacivert ve yeşil tonları kullanılırken, önemli aksiyonlar (Silme) için kırmızı renk tercih ettim.

Teknik Altyapı ve Kullanılan Teknolojiler
Framework: React Native CLI

Navigation: React Navigation Stack (Sayfalar arası akıcı geçiş ve parametre transferi).

State Management: useState (Veri yönetimi) ve useEffect (Navigasyon dinleyicileri).

Performance: Daha az bellek kullanımı için FlatList.

Edge Case: Boş not eklenmemesi için trim() kontrolü ve doğrulama mekanizması ekledim.

Figma Dosyası: (https://www.figma.com/design/w3aBhTvVjfLQiqoupxvm6x/Untitled?node-id=8-19&m=dev&t=4pdzsNrLYs4IA5sr-1)

Kurulum ve Çalıştırma kodu
npm install

npx react-native run-android