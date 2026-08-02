# pikselmikser — ajans sitesi

Tek dosyalık statik site. `index.html` içinde HTML, CSS ve JS birlikte duruyor;
derleme adımı yok, dosyayı tarayıcıda açman yeterli.

## Dosyalar

```
index.html    → sitenin tamamı
.gitignore    → repoya girmemesi gerekenler
README.md     → bu dosya
```

## Kurulum (bir kere)

Git yüklü değilse: https://git-scm.com/downloads

```bash
cd ~/Sites/pikselmikser        # dosyaların olduğu klasör
git init
git add .
git commit -m "İlk taslak"
git branch -M main
```

GitHub'da `pikselmikser` adıyla boş bir repo aç (README ekleme seçeneğini işaretleme),
sonra:

```bash
git remote add origin https://github.com/KULLANICI-ADIN/pikselmikser.git
git push -u origin main
```

## Günlük kullanım

```bash
git status                     # neyi değiştirdim
git add .
git commit -m "Hizmetler bölümü güncellendi"
git push
```

Her `commit` bir geri dönüş noktası. Bir şeyi bozarsan:

```bash
git log --oneline              # commit listesi
git checkout <commit-id> -- index.html   # o dosyayı eski haline döndür
```

## Yayına alma — GitHub Pages (ücretsiz)

1. Repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main`, klasör: `/ (root)` → **Save**
4. Birkaç dakika sonra site `https://KULLANICI-ADIN.github.io/pikselmikser/` adresinde yayında.

Bundan sonra her `git push`, siteyi otomatik günceller.

### Kendi alan adını bağlama

1. Settings → Pages → **Custom domain** alanına `pikselmikser.com` yaz, Save.
2. Alan adı sağlayıcının DNS panelinde:
   - `A` kaydı `@` → `185.199.108.153`
   - `A` kaydı `@` → `185.199.109.153`
   - `A` kaydı `@` → `185.199.110.153`
   - `A` kaydı `@` → `185.199.111.153`
   - `CNAME` kaydı `www` → `KULLANICI-ADIN.github.io`
3. DNS yayılınca Settings → Pages'te **Enforce HTTPS** kutusunu işaretle.

> GitHub Pages sadece statik dosya sunar. İletişim formunun gerçekten mail
> göndermesi için Formspree, Netlify Forms veya Web3Forms gibi bir servis gerekiyor —
> hepsinin ücretsiz planı var ve form etiketine tek satır `action` eklemek yetiyor.

## Alternatif: Netlify / Vercel

Repoyu bağlarsın, sonrası aynı: her push'ta otomatik yayın.
Netlify'ın kendi form servisi var, iletişim formu için ek kurulum istemez.

## Yedek notu

Kod GitHub'da duruyor ama tek kopyaya güvenme. Ayda bir:

```bash
git bundle create ~/yedek/pikselmikser-$(date +%Y%m%d).bundle --all
```

Bu tek dosya, tüm geçmişiyle birlikte reponun tam yedeği.
