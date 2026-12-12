# Travel eSIM prices by country — open data (eSIM SOS)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25122411.svg)](https://doi.org/10.5281/zenodo.25122411)

[Русский](#русский) · [English](#english)

## Русский

Открытые цены туристических eSIM (только мобильный интернет, без номера) по 198+ странам и регионам — в рублях и долларах. Данные публикует [eSIM SOS](https://esimsos.net), лицензия CC BY 4.0.

- **Снимок:** 11.12.2026, 23:47 UTC (`checked_at` в фиде), курс ЦБ 82,79 ₽ за доллар (`rub_rate`).
- **Объём:** 1 611 тарифов, 202 кода стран и регионов.
- **Источник:** открытый фид https://esimsos.net/feeds/esim-prices.json — на сайте он пересобирается каждые 30 минут; здесь лежит снимок, который обновляется скриптом (см. «Как обновить»).

### Файлы

| Файл | Что внутри |
|---|---|
| `data/esim-prices.json` | фид целиком: у каждого тарифа код страны, объём, срок, цена в ₽ и $, цена за ГБ, сети, флаг регионального пакета, ссылка на страницу страны, дата проверки и курс |
| `data/esim-prices.csv` | все тарифы одной таблицей: `country_code, country, gb, days, price_rub, price_usd, url` (UTF-8, заголовок в первой строке) |
| `data/insights.json` | открытые агрегаты eSIM SOS о выдаче и расходе: сколько трафика реально тратят, скорость выдачи QR, время до первого подключения, спрос по странам, ответы поддержки. Только группы от 20 наблюдений, без данных покупателей |
| `scripts/update.js` | пересборка `data/` из живых фидов |

### Популярные направления: самые дешёвые пакеты

Цены на 11.12.2026. Ячейка — самый дешёвый тариф ровно этого объёма и его срок. «За ГБ» — цена пакета 10 ГБ, делённая на 10.

| Страна | 1 ГБ | 5 ГБ | 10 ГБ | За ГБ (в пакете 10 ГБ) |
|---|---|---|---|---|
| [Турция](https://esimsos.net/esim/turkey) | 171 ₽ / 7 дн. | 268 ₽ / 30 дн. | 452 ₽ / 30 дн. | 45 ₽ ($0.55) |
| [Таиланд](https://esimsos.net/esim/thailand) | 202 ₽ / 7 дн. ¹ | 432 ₽ / 30 дн. | 740 ₽ / 30 дн. | 74 ₽ ($0.89) |
| [ОАЭ](https://esimsos.net/esim/uae) | 226 ₽ / 7 дн. | 877 ₽ / 30 дн. | 1 203 ₽ / 30 дн. | 120 ₽ ($1.45) |
| [Египет](https://esimsos.net/esim/egypt) | 162 ₽ / 7 дн. | 649 ₽ / 30 дн. | 1 131 ₽ / 30 дн. | 113 ₽ ($1.37) |
| [Китай](https://esimsos.net/esim/china) | 211 ₽ / 7 дн. ¹ | 414 ₽ / 30 дн. | 799 ₽ / 30 дн. | 80 ₽ ($0.97) |
| [Вьетнам](https://esimsos.net/esim/vietnam) | 191 ₽ / 7 дн. | 268 ₽ / 30 дн. | 480 ₽ / 30 дн. | 48 ₽ ($0.58) |
| [Грузия](https://esimsos.net/esim/georgia) | 237 ₽ / 7 дн. | 576 ₽ / 30 дн. | 1 118 ₽ / 30 дн. | 112 ₽ ($1.35) |
| [Италия](https://esimsos.net/esim/italy) | 176 ₽ / 7 дн. ¹ | 355 ₽ / 30 дн. | 644 ₽ / 30 дн. | 64 ₽ ($0.78) |
| [Казахстан](https://esimsos.net/esim/kazakhstan) | 217 ₽ / 7 дн. ¹ | 423 ₽ / 30 дн. | 735 ₽ / 30 дн. | 74 ₽ ($0.89) |
| [Армения](https://esimsos.net/esim/armenia) | 174 ₽ / 7 дн. | 615 ₽ / 30 дн. | 1 010 ₽ / 30 дн. | 101 ₽ ($1.22) |
| [Япония](https://esimsos.net/esim/japan) | 143 ₽ / 7 дн. | 364 ₽ / 30 дн. | 634 ₽ / 30 дн. | 63 ₽ ($0.77) |
| [Узбекистан](https://esimsos.net/esim/uzbekistan) | 217 ₽ / 7 дн. ¹ | 432 ₽ / 30 дн. | 750 ₽ / 30 дн. | 75 ₽ ($0.91) |
| [Индонезия](https://esimsos.net/esim/indonesia) | 152 ₽ / 7 дн. | 413 ₽ / 30 дн. | 702 ₽ / 30 дн. | 70 ₽ ($0.85) |
| [Беларусь](https://esimsos.net/esim/belarus) | 181 ₽ / 7 дн. | 741 ₽ / 30 дн. | 1 327 ₽ / 30 дн. | 133 ₽ ($1.60) |
| [Испания](https://esimsos.net/esim/spain) | 176 ₽ / 7 дн. ¹ | 316 ₽ / 30 дн. | 576 ₽ / 30 дн. | 58 ₽ ($0.70) |

¹ Региональный пакет: тот же тариф работает и в соседних странах (`is_regional: true` в фиде).

Цены в долларах по каждому тарифу — в `data/esim-prices.csv`.

### Методика

- Цены — розничные цены eSIM SOS, те же, что на страницах стран на сайте. Оптовых цен и наценки в данных нет.
- Рубли пересчитываются из долларов по курсу ЦБ; курс и время проверки записаны в каждой строке фида (`rub_rate`, `checked_at`).
- В таблице выше для каждой страны взят самый дешёвый тариф ровно 1, 5 и 10 ГБ среди всех тарифов страны, включая региональные. При равной цене берётся более долгий срок.
- Направления выбраны по спросу у покупателей eSIM SOS (`orders_by_country` в `data/insights.json`) плюс Италия и Испания.
- Пробный пакет в фид и таблицу не входит: это отдельное предложение, один на покупателя (см. «Ссылки»).
- Цены меняются вместе с курсом. Перед покупкой сверяйтесь со страницей страны.

### Как поставить eSIM до поездки

Тариф включается при первом подключении к сети в стране поездки, поэтому eSIM можно поставить дома заранее. Профиль ставится один раз: не удаляйте его.

**iPhone**
1. Настройки → Сотовая связь → Добавить eSIM → «Использовать QR-код», наведите камеру на QR-код из заказа. Если заказ открыт на этом же iPhone — кнопка установки в один тап или долгое нажатие на QR → «Добавить eSIM».
2. В «Сотовых данных» выберите новую eSIM, основную SIM оставьте для звонков.
3. У новой eSIM включите «Роуминг данных».

**Android**
1. Настройки → Подключения → Диспетчер SIM-карт → Добавить eSIM, отсканируйте QR-код. На Pixel: Сеть и интернет → SIM-карты → Скачать SIM.
2. В «Мобильных данных» выберите новую eSIM, основную SIM оставьте для звонков.
3. У новой eSIM включите «Роуминг данных».

Нет интернета на месте? Чаще всего в «Сотовых данных» («Мобильных данных») выбрана не та линия.

### Как обновить

```
node scripts/update.js
```

Нужен Node.js 18+, зависимостей нет. Скрипт скачивает фид цен и `insights.json` и пересобирает `data/`. Таблица в README — снимок на дату выше, она не пересобирается.

### Лицензия и ссылка на источник

[CC BY 4.0](LICENSE). Используйте свободно, в том числе в коммерческих целях, с указанием источника: **eSIM SOS, https://esimsos.net/data**.

### Ссылки

- Открытые данные и методика сборки: https://esimsos.net/data
- Фид цен: https://esimsos.net/feeds/esim-prices.json (то же в CSV: https://esimsos.net/feeds/esim-prices.csv)
- Пробная eSIM, чтобы проверить телефон и сеть до покупки пакета: https://esimsos.net/probnaya-esim
- Этот набор на Hugging Face: https://huggingface.co/datasets/esimsos/travel-esim-prices-by-country

---

## English

Open prices of travel eSIMs (mobile data only, no phone number) for 198+ countries and regions, in rubles and US dollars. Published by eSIM SOS under CC BY 4.0.

- **Snapshot:** 2026-12-11 23:47 UTC (`checked_at` in the feed), Bank of Russia rate 82.79 RUB per USD (`rub_rate`).
- **Size:** 1,611 plans, 202 country and region codes.
- **Source:** the open feed https://esimsos.net/feeds/esim-prices.json, rebuilt on the site every 30 minutes. This repository holds a snapshot refreshed by a script (see "How to update").

### Files

| File | Contents |
|---|---|
| `data/esim-prices.json` | the full feed: per plan — country code, data, validity, price in RUB and USD, price per GB, networks, regional flag, country page URL, check time and rate |
| `data/esim-prices.csv` | all plans as one table: `country_code, country, gb, days, price_rub, price_usd, url` (UTF-8, header row; country names in Russian) |
| `data/insights.json` | eSIM SOS open aggregates on delivery and usage: how much data travelers actually use, QR delivery speed, time to first connection, demand by country, support response. Groups of 20+ observations only, no customer data. Labels are in Russian |
| `scripts/update.js` | rebuilds `data/` from the live feeds |

### Popular destinations: cheapest plans

Prices as of 2026-12-11. Each cell is the cheapest plan of exactly that size and its validity. "Per GB" is the 10 GB price divided by 10.

| Country | 1 GB | 5 GB | 10 GB | Per GB (10 GB plan) |
|---|---|---|---|---|
| [Turkey](https://esimsos.net/en/esim/turkey) | $2.07 / 171 ₽ / 7 d | $3.24 / 268 ₽ / 30 d | $5.46 / 452 ₽ / 30 d | $0.55 (45 ₽) |
| [Thailand](https://esimsos.net/en/esim/thailand) | $2.44 / 202 ₽ / 7 d ¹ | $5.22 / 432 ₽ / 30 d | $8.94 / 740 ₽ / 30 d | $0.89 (74 ₽) |
| [UAE](https://esimsos.net/en/esim/uae) | $2.73 / 226 ₽ / 7 d | $10.59 / 877 ₽ / 30 d | $14.53 / 1,203 ₽ / 30 d | $1.45 (120 ₽) |
| [Egypt](https://esimsos.net/en/esim/egypt) | $1.96 / 162 ₽ / 7 d | $7.84 / 649 ₽ / 30 d | $13.66 / 1,131 ₽ / 30 d | $1.37 (113 ₽) |
| [China](https://esimsos.net/en/esim/china) | $2.55 / 211 ₽ / 7 d ¹ | $5.00 / 414 ₽ / 30 d | $9.65 / 799 ₽ / 30 d | $0.97 (80 ₽) |
| [Vietnam](https://esimsos.net/en/esim/vietnam) | $2.31 / 191 ₽ / 7 d | $3.24 / 268 ₽ / 30 d | $5.80 / 480 ₽ / 30 d | $0.58 (48 ₽) |
| [Georgia](https://esimsos.net/en/esim/georgia) | $2.86 / 237 ₽ / 7 d | $6.96 / 576 ₽ / 30 d | $13.50 / 1,118 ₽ / 30 d | $1.35 (112 ₽) |
| [Italy](https://esimsos.net/en/esim/italy) | $2.12 / 176 ₽ / 7 d ¹ | $4.29 / 355 ₽ / 30 d | $7.78 / 644 ₽ / 30 d | $0.78 (64 ₽) |
| [Kazakhstan](https://esimsos.net/en/esim/kazakhstan) | $2.62 / 217 ₽ / 7 d ¹ | $5.11 / 423 ₽ / 30 d | $8.88 / 735 ₽ / 30 d | $0.89 (74 ₽) |
| [Armenia](https://esimsos.net/en/esim/armenia) | $2.10 / 174 ₽ / 7 d | $7.43 / 615 ₽ / 30 d | $12.20 / 1,010 ₽ / 30 d | $1.22 (101 ₽) |
| [Japan](https://esimsos.net/en/esim/japan) | $1.73 / 143 ₽ / 7 d | $4.40 / 364 ₽ / 30 d | $7.66 / 634 ₽ / 30 d | $0.77 (63 ₽) |
| [Uzbekistan](https://esimsos.net/en/esim/uzbekistan) | $2.62 / 217 ₽ / 7 d ¹ | $5.22 / 432 ₽ / 30 d | $9.06 / 750 ₽ / 30 d | $0.91 (75 ₽) |
| [Indonesia](https://esimsos.net/en/esim/indonesia) | $1.84 / 152 ₽ / 7 d | $4.99 / 413 ₽ / 30 d | $8.48 / 702 ₽ / 30 d | $0.85 (70 ₽) |
| [Belarus](https://esimsos.net/en/esim/belarus) | $2.19 / 181 ₽ / 7 d | $8.95 / 741 ₽ / 30 d | $16.03 / 1,327 ₽ / 30 d | $1.60 (133 ₽) |
| [Spain](https://esimsos.net/en/esim/spain) | $2.12 / 176 ₽ / 7 d ¹ | $3.82 / 316 ₽ / 30 d | $6.96 / 576 ₽ / 30 d | $0.70 (58 ₽) |

¹ Regional plan: the same plan also works in neighboring countries (`is_regional: true` in the feed).

### Methodology

- Prices are eSIM SOS retail prices, the same as on the site's country pages. No wholesale prices or margins.
- Ruble prices are converted from USD at the Bank of Russia rate; the rate and check time are stored in every feed row (`rub_rate`, `checked_at`).
- The table takes, per country, the cheapest plan of exactly 1, 5 and 10 GB among all plans for that country, regional ones included. On a price tie the longer validity wins.
- Destinations are picked by eSIM SOS customer demand (`orders_by_country` in `data/insights.json`), plus Italy and Spain.
- The trial package is not in the feed or the table: it is a separate one-per-customer offer (see "Links").
- Prices move with the exchange rate. Check the country page before buying.

### Installing an eSIM before your trip

The plan starts when you first connect to a network in your destination, so you can install the eSIM at home in advance. Install the profile once and don't delete it.

**iPhone**
1. Settings → Cellular → Add eSIM → "Use QR Code", point the camera at the QR code from your order. Viewing the order on that same iPhone? Use the one-tap install button, or long-press the QR → "Add eSIM".
2. In "Cellular Data" pick the new eSIM, keep your main SIM for calls.
3. Turn on "Data Roaming" for the new eSIM.

**Android**
1. Settings → Connections → SIM manager → Add eSIM, scan the QR code. On Pixel: Network & internet → SIMs → Download a SIM.
2. In "Mobile data" pick the new eSIM, keep your main SIM for calls.
3. Turn on "Data roaming" for the new eSIM.

No internet at your destination? Most often the wrong line is selected in "Cellular Data" / "Mobile data".

### How to update

```
node scripts/update.js
```

Requires Node.js 18+, no dependencies. The script downloads the price feed and `insights.json` and rebuilds `data/`. The README table is a snapshot as of the date above and is not regenerated.

### License and attribution

[CC BY 4.0](LICENSE). Free to use, including commercially, with attribution: **eSIM SOS, https://esimsos.net/data**.

### Links

- Open data and how it is collected (in Russian): https://esimsos.net/data
- Price feed: https://esimsos.net/feeds/esim-prices.json (CSV: https://esimsos.net/feeds/esim-prices.csv)
- Trial eSIM to test your phone and the network before buying a plan (in Russian): https://esimsos.net/probnaya-esim
- This dataset on Hugging Face: https://huggingface.co/datasets/esimsos/travel-esim-prices-by-country
