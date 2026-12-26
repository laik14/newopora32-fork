        // Basic variables
        let currentService = '';
        let scrollPosition = 0;
        let currentCity = (document.body && document.body.getAttribute('data-city')) || 'bryansk'; // Default city

        // City data for dynamic content
        const cityData = {
            bryansk: {
                name: 'Брянске',
                nameGenitive: 'Брянска', // родительный падеж
                nameDative: 'Брянску', // дательный падеж 
                nameInstrumental: 'Брянском', // творительный падеж
                namePrepositional: 'Брянске', // предложный падеж (в чём?)
                region: 'Брянская область',
                phone: '+7 (919) 207-14-24',
                address: 'ул. Центральная, д. 1в',
                coords: { lat: '53.304533', lng: '34.311386' },
                price: { consultation: '3 500', group: '2 000', course: '4 500', support: '25 000' },
                geoRegion: 'RU-BR',
                geoPlace: 'Брянск'
            },
            tula: {
                name: 'Туле',
                nameGenitive: 'Тулы',
                nameDative: 'Туле', 
                nameInstrumental: 'Тулой',
                namePrepositional: 'Туле',
                region: 'Тульская область',
                phone: '+7 (919) 207-14-24',
                address: 'ул. Ленина, д. 15',
                coords: { lat: '54.195506', lng: '37.618423' },
                price: { consultation: '3 800', group: '2 200', course: '4 800', support: '27 000' },
                geoRegion: 'RU-TU',
                geoPlace: 'Тула'
            },
            novomoskovsk: {
                name: 'Новомосковске',
                nameGenitive: 'Новомосковска',
                nameDative: 'Новомосковску',
                nameInstrumental: 'Новомосковском',
                namePrepositional: 'Новомосковске',
                region: 'Тульская область',
                phone: '+7 (919) 207-14-24',
                address: 'пр. Трудовые резервы, д. 8',
                coords: { lat: '54.018264', lng: '38.282891' },
                price: { consultation: '3 600', group: '2 100', course: '4 600', support: '26 000' },
                geoRegion: 'RU-TU',
                geoPlace: 'Новомосковск'
            },
            kaluga: {
                name: 'Калуге',
                nameGenitive: 'Калуги',
                nameDative: 'Калуге',
                nameInstrumental: 'Калугой',
                namePrepositional: 'Калуге',
                region: 'Калужская область',
                phone: '+7 (919) 207-14-24',
                address: 'ул. Кирова, д. 22',
                coords: { lat: '54.530569', lng: '36.271953' },
                price: { consultation: '3 400', group: '1 900', course: '4 400', support: '24 000' },
                geoRegion: 'RU-KA',
                geoPlace: 'Калуга'
            },
            orel: {
                name: 'Орле',
                nameGenitive: 'Орла',
                nameDative: 'Орлу',
                nameInstrumental: 'Орлом',
                namePrepositional: 'Орле',
                region: 'Орловская область',
                phone: '+7 (919) 207-14-24',
                address: 'ул. Московская, д. 33',
                coords: { lat: '52.967410', lng: '36.070508' },
                price: { consultation: '3 300', group: '1 800', course: '4 300', support: '23 000' },
                geoRegion: 'RU-OR',
                geoPlace: 'Орёл'
            },
            ekaterinburg: {
                name: 'Екатеринбурге',
                nameGenitive: 'Екатеринбурга',
                nameDative: 'Екатеринбургу',
                nameInstrumental: 'Екатеринбургом',
                namePrepositional: 'Екатеринбурге',
                region: 'Свердловская область',
                phone: '+7 (919) 207-14-24',
                address: 'ул. Малышева, д. 101',
                coords: { lat: '56.838607', lng: '60.605514' },
                price: { consultation: '4 000', group: '2 500', course: '5 000', support: '30 000' },
                geoRegion: 'RU-SVE',
                geoPlace: 'Екатеринбург'
            },
            cheboksary: {
                name: 'Чебоксарах',
                nameGenitive: 'Чебоксар',
                nameDative: 'Чебоксарам',
                nameInstrumental: 'Чебоксарами',
                namePrepositional: 'Чебоксарах',
                region: 'Чувашская Республика',
                phone: '+7 (919) 207-14-24',
                address: 'пр. Ленина, д. 45',
                coords: { lat: '56.132049', lng: '47.251431' },
                price: { consultation: '3 200', group: '1 800', course: '4 200', support: '22 000' },
                geoRegion: 'RU-CU',
                geoPlace: 'Чебоксары'
            }
        };



        // City content update functions
        function updateContentForCity(cityKey) {
            if (!cityData[cityKey]) return;
            
            const city = cityData[cityKey];
            currentCity = cityKey;
            
            // Update page title and meta
            document.getElementById('pageTitle').textContent = `ОПОРА — помощь при зависимости и созависимости в ${city.name}`;
            document.getElementById('pageDescription').setAttribute('content', `ОПОРА — консультации, апробация (оценка и маршрутизация), группы, вебинары и сопровождение. Связь: ${city.phone}`);
            const pageKeywords = document.getElementById('pageKeywords');
            if (pageKeywords) pageKeywords.setAttribute('content', `ОПОРА ${city.geoPlace}, зависимость ${city.geoPlace}, созависимость ${city.geoPlace}, группы поддержки, консультации, вебинары, сопровождение`);

            // Update Open Graph tags
            document.getElementById('ogTitle').setAttribute('content', `ОПОРА — помощь при зависимости и созависимости в ${city.name}`);
            document.getElementById('ogDescription').setAttribute('content', `ОПОРА — поддержка при зависимости и созависимости в ${city.name}: консультации, апробация, группы, вебинары и сопровождение. Связь: ${city.phone}`);
            const seoBaseUrl = 'https://narcolog-vozrogdenie.ru';
            const seoCityUrl = seoBaseUrl + (cityKey === 'bryansk' ? '/' : '/' + cityKey + '/');
            const ogUrlEl = document.querySelector('meta[property="og:url"]');
            const twitterUrlEl = document.querySelector('meta[name="twitter:url"]');
            if (ogUrlEl) ogUrlEl.setAttribute('content', seoCityUrl);
            if (twitterUrlEl) twitterUrlEl.setAttribute('content', seoCityUrl);

            // Update geo tags
            document.getElementById('geoRegion').setAttribute('content', city.geoRegion);
            document.getElementById('geoPlace').setAttribute('content', city.geoPlace);
            document.querySelectorAll('meta[name="geo.position"]').forEach(el => el.setAttribute('content', `${city.coords.lat};${city.coords.lng}`));
            document.querySelectorAll('meta[name="ICBM"]').forEach(el => el.setAttribute('content', `${city.coords.lat}, ${city.coords.lng}`));
            
            // Update main content
            document.getElementById('heroTitle').textContent = `ОПОРА — помощь при зависимости и созависимости в ${city.name}`;
            document.getElementById('heroDescription').textContent = `Проект поддержки: консультации, апробация (оценка и маршрутизация), группы, вебинары и сопровождение. Брянск и онлайн.`;
            
            document.getElementById('servicesTitle').textContent = `Услуги проекта «ОПОРА» в ${city.name} — помощь при зависимости и созависимости`;
            document.getElementById('servicesDescription').innerHTML = `
                <p style="margin-bottom: 15px;">🎯 Помощь при созависимости в ${city.name}: индивидуальные консультации психолога, группы поддержки, семейная терапия</p>
                <div style="display: inline-block; text-align: left; font-size: 16px;">
                    <p style="margin: 8px 0;">✅ Опытные психологи по работе с созависимостью</p>
                    <p style="margin: 8px 0;">✅ Анонимность и бережная коммуникация</p>
                    <p style="margin: 8px 0;">✅ Онлайн и офлайн форматы</p>
                    <p style="margin: 8px 0;">✅ Быстрая связь через Telegram</p>
                    <p style="margin: 8px 0;">✅ Поддерживающее сообщество единомышленников</p>
                </div>
            `;
            
            document.getElementById('aboutTitle').textContent = `О проекте «ОПОРА»`;
            document.getElementById('contactTitle').textContent = `Контакты проекта «ОПОРА»`;
            document.getElementById('contactDescription').textContent = `Связь через Telegram. Консультации, апробация (оценка и маршрутизация), группы поддержки и вебинары.`;
            
            // Update service prices (consultation / group / course / support)
            const priceElements = document.querySelectorAll('.service-price');
            if (priceElements[0]) priceElements[0].textContent = `от ${city.price.consultation} ₽/сессия`;
            if (priceElements[1]) priceElements[1].textContent = `от ${city.price.group} ₽/занятие`;
            if (priceElements[2]) priceElements[2].textContent = `от ${city.price.course} ₽/сессия`;
            if (priceElements[3]) priceElements[3].textContent = `от ${city.price.support} ₽/Курс`;
            
            // Update all service card cities in descriptions with proper case mapping
            const serviceCards = document.querySelectorAll('.service-card');
            serviceCards.forEach(card => {
                let cardText = card.innerHTML;
                
                // Заменяем названия городов в предложном падеже ("в городе")
                cardText = cardText
                    .replace(/в Брянске(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Туле(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Новомосковске(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Калуге(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Орле(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Екатеринбурге(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Чебоксарах(?![а-я])/g, `в ${city.name}`);
                
                // Заменяем отдельно стоящие названия городов в именительном падеже
                cardText = cardText
                    .replace(/\bБрянск\b(?!\s)/g, city.geoPlace)
                    .replace(/\bТула\b(?!\s)/g, city.geoPlace)
                    .replace(/\bНовомосковск\b(?!\s)/g, city.geoPlace)
                    .replace(/\bКалуга\b(?!\s)/g, city.geoPlace)
                    .replace(/\bОрёл\b(?!\s)/g, city.geoPlace)
                    .replace(/\bЕкатеринбург\b(?!\s)/g, city.geoPlace)
                    .replace(/\bЧебоксары\b(?!\s)/g, city.geoPlace);
                
                card.innerHTML = cardText;
            });
            
            // Update accordion content with city names
            const accordionContents = document.querySelectorAll('.accordion-content');
            accordionContents.forEach(content => {
                let contentText = content.innerHTML;
                
                // Заменяем предложный падеж
                contentText = contentText
                    .replace(/в Брянске(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Туле(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Новомосковске(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Калуге(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Орле(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Екатеринбурге(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Чебоксарах(?![а-я])/g, `в ${city.name}`);
                
                // Заменяем именительный падеж
                contentText = contentText
                    .replace(/\bБрянск\b(?!\s)/g, city.geoPlace)
                    .replace(/\bТула\b(?!\s)/g, city.geoPlace)
                    .replace(/\bНовомосковск\b(?!\s)/g, city.geoPlace)
                    .replace(/\bКалуга\b(?!\s)/g, city.geoPlace)
                    .replace(/\bОрёл\b(?!\s)/g, city.geoPlace)
                    .replace(/\bЕкатеринбург\b(?!\s)/g, city.geoPlace)
                    .replace(/\bЧебоксары\b(?!\s)/g, city.geoPlace);
                
                content.innerHTML = contentText;
            });
            
            // Update modal prices
            updateModalPrices(city);
            
            // Update contact info
            updateContactInfo(city);
            
            // Update contact modal data
            updateContactModalData(city);
            
            // Update mobile call button
            updateMobileCallButton(city);
            
            // Update SEO cities block
            updateSeoCitiesBlock(city);
            
            // Update footer content
            updateFooterContent(city);
            
            // Update "About" section description
            const aboutText = document.querySelector('.about-text');
            if (aboutText) {
                let aboutHTML = aboutText.innerHTML;
                aboutHTML = aboutHTML
                    .replace(/🏥 [^<]+/g, `Проект ОПОРА в ${city.name}`)
                    .replace(/в Брянске(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Туле(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Новомосковске(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Калуге(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Орле(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Екатеринбурге(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Чебоксарах(?![а-я])/g, `в ${city.name}`)
                    .replace(/\bБрянск\b(?!\s)/g, city.geoPlace)
                    .replace(/\bТула\b(?!\s)/g, city.geoPlace)
                    .replace(/\bНовомосковск\b(?!\s)/g, city.geoPlace)
                    .replace(/\bКалуга\b(?!\s)/g, city.geoPlace)
                    .replace(/\bОрёл\b(?!\s)/g, city.geoPlace)
                    .replace(/\bЕкатеринбург\b(?!\s)/g, city.geoPlace)
                    .replace(/\bЧебоксары\b(?!\s)/g, city.geoPlace);
                aboutText.innerHTML = aboutHTML;
            }
            
            // Update SEO text content
            const seoTextContent = document.querySelector('.seo-text-content');
            if (seoTextContent) {
                let seoHTML = seoTextContent.innerHTML;
                
                // Обновляем заголовок SEO блока  
                const seoTextTitle = document.querySelector('.seo-text-title');
                if (seoTextTitle) {
                    seoTextTitle.textContent = `Проект ОПОРА — поддержка при созависимости в ${city.name} и ${city.region.toLowerCase()}`;
                }
                
                // Полностью заменяем контент SEO блока с актуальной информацией для города
                seoHTML = `
                    <p><strong>Помощь при созависимости в ${city.name}</strong> — поддержка для родственников и близких людей зависимых. Мы проводим диагностику отношений, семейную терапию, индивидуальные консультации и группы поддержки, помогая выстроить здоровые границы и восстановить самоценность.</p>

                    <p><strong>Что доступно в ${city.name}:</strong> диагностика созависимости, индивидуальные консультации психолога, семейная терапия, групповые встречи для родственников, вебинары и практические курсы по личным границам и самоподдержке.</p>

                    <p><strong>Форматы работы:</strong> онлайн и офлайн, краткие интенсивы и длительные программы сопровождения. Предусмотрена экстренная консультация и поддержка через Telegram.</p>

                    <p><strong>Контакты и запись:</strong> консультации и запись по телефону ${city.phone}. Первая консультация часто проводится бесплатно или по льготной стоимости; работа анонимна и без стигмы.</p>
                `;
                
                seoTextContent.innerHTML = seoHTML;
            }
            
            // Update SEO block headings (but NOT the links in the 4th block)
            const seoBlocks = document.querySelectorAll('.seo-block');
            seoBlocks.forEach((block, index) => {
                const heading = block.querySelector('h4');
                
                if (heading && index !== 3) { // Не обновляем заголовок блока "📍 Города обслуживания"
                    let headingText = heading.textContent;
                    headingText = headingText
                        .replace(/в Брянске(?![а-я])/g, `в ${city.name}`)
                        .replace(/в Туле(?![а-я])/g, `в ${city.name}`)
                        .replace(/в Новомосковске(?![а-я])/g, `в ${city.name}`)
                        .replace(/в Калуге(?![а-я])/g, `в ${city.name}`)
                        .replace(/в Орле(?![а-я])/g, `в ${city.name}`)
                        .replace(/в Екатеринбурге(?![а-я])/g, `в ${city.name}`)
                        .replace(/в Чебоксарах(?![а-я])/g, `в ${city.name}`)
                        .replace(/\bБрянск\b(?!\s)/g, city.geoPlace)
                        .replace(/\bТула\b(?!\s)/g, city.geoPlace)
                        .replace(/\bНовомосковск\b(?!\s)/g, city.geoPlace)
                        .replace(/\bКалуга\b(?!\s)/g, city.geoPlace)
                        .replace(/\bОрёл\b(?!\s)/g, city.geoPlace)
                        .replace(/\bЕкатеринбург\b(?!\s)/g, city.geoPlace)
                        .replace(/\bЧебоксары\b(?!\s)/g, city.geoPlace);
                    heading.innerHTML = headingText;
                }
                
                // Обновляем ссылки только в первых трех блоках (не в блоке городов)
                if (index !== 3) {
                    const links = block.querySelectorAll('a');
                    links.forEach(link => {
                        let linkText = link.textContent;
                        linkText = linkText
                            .replace(/\bБрянск\b(?!\s)/g, city.geoPlace)
                            .replace(/\bТула\b(?!\s)/g, city.geoPlace)
                            .replace(/\bНовомосковск\b(?!\s)/g, city.geoPlace)
                            .replace(/\bКалуга\b(?!\s)/g, city.geoPlace)
                            .replace(/\bОрёл\b(?!\s)/g, city.geoPlace)
                            .replace(/\bЕкатеринбург\b(?!\s)/g, city.geoPlace)
                            .replace(/\bЧебоксары\b(?!\s)/g, city.geoPlace);
                        link.textContent = linkText;
                    });
                }
            });
            
            // Update canonical URL and hreflang
            const canonicalEl = document.getElementById('canonicalUrl');
            if (canonicalEl) canonicalEl.setAttribute('href', seoCityUrl);
            document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => el.setAttribute('href', seoCityUrl));
            const schemaEl = document.getElementById('schemaOrg');
            if (schemaEl) {
                try {
                    const schema = JSON.parse(schemaEl.textContent);
                    const graph = schema['@graph'] || [];
                    const org = graph.find(x => x['@id'] === seoBaseUrl + '/#organization');
                    if (org) {
                        org.url = seoCityUrl;
                        org.telephone = city.phone;
                        if (org.address) {
                            org.address.streetAddress = city.address;
                            org.address.addressLocality = city.geoPlace;
                            org.address.addressRegion = city.region;
                        }
                        if (org.geo) {
                            org.geo.latitude = city.coords.lat;
                            org.geo.longitude = city.coords.lng;
                        }
                        org.areaServed = [{ '@type': 'City', 'name': city.geoPlace }];
                    }
                    const webpage = graph.find(x => x['@type'] === 'WebPage');
                    if (webpage) {
                        webpage.url = seoCityUrl;
                        webpage['@id'] = seoCityUrl + '#webpage';
                        webpage.name = `ОПОРА — помощь при зависимости и созависимости в ${city.name}`;
                    }
                    const breadcrumbs = graph.find(x => x['@type'] === 'BreadcrumbList');
                    if (breadcrumbs && breadcrumbs.itemListElement && breadcrumbs.itemListElement[0]) {
                        breadcrumbs.itemListElement[0].item = seoCityUrl;
                    }
                    schemaEl.textContent = JSON.stringify(schema);
                } catch (e) {
                    console.warn('Schema update skipped', e);
                }
            }

            // Update service data prices for this city
            updateServiceDataPrices(city);
            
            console.log(`Content updated for ${city.name}`);
        }

        function updateModalPrices(city) {
            // Project OPPORA: only update if services exist
            if (serviceData.consulting) serviceData.consulting.price = `от ${city.price.consultation} ₽/консультация`;
            if (serviceData.groups) serviceData.groups.price = `${city.price.group} ₽/встреча`;
            if (serviceData.individual) serviceData.individual.price = `от ${city.price.course} ₽/консультация`;
        }

        function updateContactInfo(city) {
            // Update contact cards
            const phoneCard = document.querySelector('.phone-card p');
            if (phoneCard) phoneCard.innerHTML = `<strong>${city.phone}</strong>`;
            
            const addressCard = document.querySelector('.address-card');
            if (addressCard) {
                const addressP = addressCard.querySelectorAll('p');
                if (addressP[0]) addressP[0].textContent = `г. ${city.geoPlace}`;
                if (addressP[1]) addressP[1].textContent = city.address;
                
                // Update address card heading
                const addressHeading = addressCard.querySelector('h3');
                if (addressHeading) {
                    addressHeading.textContent = `📍 Наш адрес в ${city.name}`;
                }
            }

            // Update contact form fields
            const addressInput = document.getElementById('clientAddress');
            if (addressInput) addressInput.value = city.address;
            
            const phoneInput = document.getElementById('clientPhone');
            if (phoneInput) phoneInput.value = city.phone;
        }

        function updateSitemapForCity(cityKey) {
            if (!cityData[cityKey]) return;
            
            const city = cityData[cityKey];
            
            // Update sitemap titles with existence checks
            const sitemapTitle = document.getElementById('sitemapTitle');
            if (sitemapTitle) {
                sitemapTitle.textContent = `Карта сайта - Проект ОПОРА в ${city.name}`;
            }

            const sitemapServicesTitle = document.getElementById('sitemapServicesTitle');
            if (sitemapServicesTitle) {
                sitemapServicesTitle.textContent = `Услуги в ${city.name}`;
            }

            const sitemapContactTitle = document.getElementById('sitemapContactTitle');
            if (sitemapContactTitle) {
                sitemapContactTitle.textContent = `📞 Контакты в ${city.name}`;
            }

            const sitemapSpecialtyTitle = document.getElementById('sitemapSpecialtyTitle');
            if (sitemapSpecialtyTitle) {
                sitemapSpecialtyTitle.textContent = `🔎 Темы помощи в ${city.name}`;
            }
            
            const sitemapGeographyTitle = document.getElementById('sitemapGeographyTitle');
            if (sitemapGeographyTitle) {
                sitemapGeographyTitle.textContent = `🌍 География обслуживания проекта ОПОРА`;
            }
            
            // Update contact info in sitemap
            const sitemapContactInfo = document.getElementById('sitemapContactInfo');
            if (sitemapContactInfo) {
                sitemapContactInfo.innerHTML = `
                    <p><a href="tel:${city.phone.replace(/\s/g, '').replace(/[()]/g, '')}" style="color: #27ae60; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">📞 ${city.phone}</a></p>
                    <p><a href="mailto:ya@laik14.ru" style="color: #3498db; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">📧 ya@laik14.ru</a></p>
                    <p><a href="#contact" onclick="closeFooterModal(); openContactModal('address'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">📍 ${city.address}</a></p>
                    <p><a href="#contact" onclick="closeFooterModal(); openContactModal('schedule'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0;">🕐 Режим работы: 24/7</a></p>
                `;
            }
            
            // Update specialty info
            const sitemapSpecialtyInfo = document.getElementById('sitemapSpecialtyInfo');
            if (sitemapSpecialtyInfo) {
                sitemapSpecialtyInfo.innerHTML = `
                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🤝 Помощь при созависимости в ${city.name}</p>
                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">👪 Семейная терапия и восстановление отношений</p>
                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🎓 Группы поддержки и обучающие программы</p>
                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🚨 Экстренная психологическая помощь 24/7</p>
                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🏠 Выезд/онлайн по ${city.region.toLowerCase()}</p>
                    <p style="color: #333; display: block; padding: 5px 0;">🔒 Конфиденциальность и анонимность</p>
                `;
            }
            
            // Update price info
            const sitemapPriceInfo = document.getElementById('sitemapPriceInfo');
            if (sitemapPriceInfo) {
                sitemapPriceInfo.innerHTML = `
                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">💰 Консультация: от ${city.price.consultation}₽/сессия</p>
                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">👥 Группы: от ${city.price.group}₽/занятие</p>
                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">👪 Семейная терапия: от ${city.price.course}₽/сессия</p>
                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">⭐ Эффективность: зависит от вовлечённости и формата</p>
                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">👥 Участников: тысячи обращений за годы работы</p>
                    <p style="color: #333; display: block; padding: 5px 0;">📅 Опыт работы: 10+ лет</p>
                `;
            }
            
            // Update button states
            document.querySelectorAll('[id^="sitemap-"]').forEach(btn => {
                btn.style.background = '#fff';
            });
            
            const activeBtn = document.getElementById(`sitemap-${cityKey}`);
            if (activeBtn) {
                activeBtn.style.background = '#f4d03f';
            }
            
            console.log(`Sitemap updated for ${city.name}`);
        }

        function updateMobileCallButton(city) {
            const mobileCallButton = document.getElementById('mobileCallButton');
            if (mobileCallButton) {
                mobileCallButton.href = `tel:${city.phone.replace(/\s/g, '').replace(/[()]/g, '')}`;
                mobileCallButton.title = `Позвонить ${city.phone}`;
            }
        }
        
        function updateFooterContent(city) {
            // Обновляем копирайт
            const footerCopyright = document.getElementById('footerCopyright');
            if (footerCopyright) {
                footerCopyright.textContent = `© 2025 Проект ОПОРА, ${city.geoPlace}. Все права защищены.`;
            }
            
            // Обновляем строку с услугами
            const footerServices = document.getElementById('footerServices');
            if (footerServices) {
                footerServices.textContent = `🤝 Помощь при созависимости | 👪 Семейная терапия | 🎓 Группы и вебинары | 📞 ${city.phone}`;
            }
        }

    function updateSeoCitiesBlock(city) {
            // Заголовок блока остается неизменным ("📍 Города обслуживания")
            
            // Обновляем только специальные ссылки (НЕ список городов)
            const emergencyLink = document.getElementById('emergencyLink');
            if (emergencyLink) {
                emergencyLink.textContent = `Психологическая помощь и группы в ${city.name}`;
            }

            const groupsLink = document.getElementById('groupsLink');
            if (groupsLink) {
                groupsLink.textContent = `Группы поддержки и семейная терапия в ${city.name}`;
            }

            // НЕ обновляем основной список городов - он должен остаться неизменным!
        }

        function updateContactModalData(city) {
            // Update contact modal data dynamically
            contactData.phone = {
                title: "📞 Контактный телефон",
                content: `
                    <div style="text-align: center; padding: 20px;">
                        <div style="font-size: 36px; margin-bottom: 20px; color: #27ae60;">📞</div>
                        <div style="font-size: 28px; font-weight: bold; margin-bottom: 15px;">
                            <a href="tel:${city.phone.replace(/\s/g, '').replace(/[()]/g, '')}" style="color: #27ae60; text-decoration: none;">${city.phone}</a>
                        </div>
                        <p style="font-size: 18px; margin-bottom: 30px; color: #333;">Круглосуточная линия помощи в ${city.name}</p>
                        
                        <div style="background: #f4d03f; border: 1px solid #000; padding: 20px; margin: 20px 0;">
                            <h4 style="margin-bottom: 10px;">🚨 Экстренные случаи в ${city.name}:</h4>
                            <p>• Кризисные состояния в отношениях</p>
                            <p>• Алкогольное отравление</p>
                            <p>• Суицидальные мысли</p>
                            <p>• Паническая атака</p>
                            <p>• Острая абстиненция</p>
                        </div>
                        
                        <div style="margin-top: 30px;">
                            <a href="tel:${city.phone.replace(/\s/g, '').replace(/[()]/g, '')}" class="cta-button" style="background-color: #27ae60; color: #fff; font-size: 18px; padding: 15px 40px;">
                                ПОЗВОНИТЬ СЕЙЧАС
                            </a>
                        </div>
                    </div>
                `
            };

            contactData.address = {
                title: `📍 Наш адрес в ${city.name}`,
                content: `
                    <div style="text-align: center; padding: 20px;">
                        <div style="font-size: 36px; margin-bottom: 20px;">📍</div>
                        <div style="font-size: 22px; font-weight: bold; margin-bottom: 10px;">г. ${city.geoPlace}</div>
                        <div style="font-size: 20px; margin-bottom: 20px;">${city.address}</div>
                        
                        <div style="border: 1px solid #000; margin: 20px 0; height: 400px; position: relative; overflow: hidden; background: #f5f5f5;" id="mapContainer">
                            <div id="mapPlaceholder" style="
                                position: absolute;
                                top: 0;
                                left: 0;
                                width: 100%;
                                height: 100%;
                                background: #f5f5f5;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                flex-direction: column;
                                z-index: 2;
                                border: none;
                                cursor: pointer;
                            ">
                                <div style="font-size: 48px; margin-bottom: 15px; animation: pulse 1.5s infinite;">🗺️</div>
                                <div style="font-size: 18px; font-weight: bold; color: #666; margin-bottom: 10px;">Загрузка карты...</div>
                                <div style="font-size: 14px; color: #999;">Нажмите для загрузки интерактивной карты</div>
                            </div>
                            <iframe 
                                id="yandexMap"
                                data-src="https://yandex.ru/map-widget/v1/?ll=${city.coords.lng}%2C${city.coords.lat}&z=16&pt=${city.coords.lng},${city.coords.lat},pm2rdm"
                                width="100%" 
                                height="100%" 
                                frameborder="0"
                                style="pointer-events: none; opacity: 0; transition: opacity 0.5s ease;"
                                onload="onMapLoad()">
                            </iframe>
                            <div id="mapOverlay" style="
                                position: absolute;
                                bottom: 20px;
                                left: 20px;
                                right: 20px;
                                background: rgba(244, 208, 63, 0.95);
                                border: 1px solid #000;
                                padding: 8px 15px;
                                font-size: 12px;
                                color: #000;
                                text-align: center;
                                cursor: pointer;
                                
                                font-weight: 500;
                                display: none;
                                z-index: 3;
                            ">
                                📍 ${city.address} | Двойной тап или Ctrl+клик для управления картой
                            </div>
                        </div>
                        
                        <div style="background: #f4d03f; border: 1px solid #000; padding: 15px; margin: 20px 0;">
                            <h4>🚗 Как добраться в ${city.name}:</h4>
                            <p>• Общественный транспорт</p>
                            <p>• Парковка: бесплатная для пациентов</p>
                            <p>• Выезд врача на дом: 30-60 минут</p>
                            <p>• Центр города: удобное расположение</p>
                        </div>
                    </div>
                `
            };
        }

        function updateServiceDataPrices(city) {
            // Update service data content with city-specific pricing and city names
            Object.keys(serviceData).forEach(key => {
                const service = serviceData[key];
                let content = service.content;
                
                // Обновляем цены: сопоставляем по ключу сервиса и ставим новые единицы измерения для отображения
                content = content.replace(/от \d+[\s]*\d* ₽(?:\/[^\s<]+)?/g, (match) => {
                    if (key === 'emergency') return `от ${city.price.consultation} ₽/Консультация`;
                    if (key === 'course') return `от ${city.price.course} ₽/Курс`;
                    if (key === 'correction') return `от ${city.price.group} ₽/Группа`;
                    // Для прочих сервисов оставляем числовую часть, но по умолчанию помечаем как /Курс
                    return match.replace(/(от \d+[\s]*\d* ₽)(?:\/[^\s<]+)?/, `$1/Курс`);
                });
                
                // Обновляем предложный падеж ("в городе")
                content = content
                    .replace(/в Брянске(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Туле(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Новомосковске(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Калуге(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Орле(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Екатеринбурге(?![а-я])/g, `в ${city.name}`)
                    .replace(/в Чебоксарах(?![а-я])/g, `в ${city.name}`);
                
                // Обновляем именительный падеж (отдельно стоящие названия)
                content = content
                    .replace(/\bБрянск\b(?!\s)/g, city.geoPlace)
                    .replace(/\bТула\b(?!\s)/g, city.geoPlace)
                    .replace(/\bНовомосковск\b(?!\s)/g, city.geoPlace)
                    .replace(/\bКалуга\b(?!\s)/g, city.geoPlace)
                    .replace(/\bОрёл\b(?!\s)/g, city.geoPlace)
                    .replace(/\bЕкатеринбург\b(?!\s)/g, city.geoPlace)
                    .replace(/\bЧебоксары\b(?!\s)/g, city.geoPlace);
                
                // Обновляем примечание о ценах
                content = content.replace(/\*Цены указаны для г\. [^*]+/g, `*Цены указаны для г. ${city.geoPlace}`);
                
                service.content = content;
            });
        }

        function changeCityContent(cityKey, event) {
            if (event) {
                event.preventDefault();
            }
            
            if (!cityData[cityKey]) {
                console.error('City not found:', cityKey);
                return false;
            }
            
            updateContentForCity(cityKey);
            
            // Close any open modals
            if (document.getElementById('footerModal').style.display === 'block') {
                closeFooterModal();
            }
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            return false;
        }

        // Footer modal functions (declare early)
        function openFooterModal(type) {
            const footer = footerData[type];
            if (!footer) return;
            
            document.getElementById('footerModalTitle').textContent = footer.title;
            document.getElementById('footerModalContent').innerHTML = footer.content;
            document.getElementById('footerModal').style.display = 'block';
            
            saveScrollPosition();
            document.body.style.top = `-${scrollPosition}px`;
            document.body.classList.add('modal-open');
        }

        function closeFooterModal() {
            document.getElementById('footerModal').style.display = 'none';
            document.body.classList.remove('modal-open');
            document.body.style.top = '';
            restoreScrollPosition();
        }

        // Service data
        const serviceData = {
            groups: {
                title: "🤝 Группы поддержки",
                price: "бесплатно / донат",
                content: `
                    <h4>О чём группы:</h4>
                    <ul>
                        <li>Понимание зависимых и созависимых паттернов</li>
                        <li>Навыки саморегуляции и поддержки</li>
                        <li>Обмен опытом в безопасной среде</li>
                    </ul>
                    <h4>Формат:</h4>
                    <p>Онлайн/офлайн, 1–2 раза в неделю, модерация специалистом.</p>
                `
            },
            mentorship: {
                title: "🧭 Сопровождение и ресоциализация",
                price: "по запросу",
                content: `
                    <h4>Что включает:</h4>
                    <ul>
                        <li>Персональный план на 1–3 месяца</li>
                        <li>Регулярные чек‑ин встречи</li>
                        <li>Помощь с документами, работой, бытом</li>
                        <li>Подключение к сообществу поддержки</li>
                    </ul>
                `
            },
            webinars: {
                title: "🎥 Вебинары и встречи",
                price: "бесплатно / донат",
                content: `
                    <h4>Что внутри:</h4>
                    <ul>
                        <li>Живые эфиры и записи</li>
                        <li>Практические задания</li>
                        <li>Ответы на вопросы</li>
                    </ul>
                    <p>Доступ через Telegram‑бота.</p>
                `
            },
            skills: {
                title: "🛡️ Навыки трезвости и профилактика срывов",
                price: "по запросу",
                content: `
                    <h4>Практики:</h4>
                    <ul>
                        <li>План безопасности и карта поддержки</li>
                        <li>Работа с триггерами</li>
                        <li>Эмоциональная регуляция</li>
                    </ul>
                `
            },
            library: {
                title: "📚 Образовательные материалы",
                price: "бесплатно",
                content: `
                    <p>Методички, чек‑листы, записи вебинаров и подборки литературы для самостоятельной работы.</p>
                `
            },
            consulting: {
                title: "🗣️ Консультация (зависимость/созависимость)",
                price: "по запросу",
                content: `
                    <h4>Что происходит на консультации:</h4>
                    <ul>
                        <li>Бережный сбор ситуации и целей</li>
                        <li>Оценка рисков и ресурсов</li>
                        <li>План ближайших шагов на 2–4 недели</li>
                        <li>Рекомендации по форматам: группы, вебинары, терапия</li>
                    </ul>
                    <h4>Формат:</h4>
                    <p>Онлайн/офлайн, 50–60 минут. Возможна консультация для родственников отдельно.</p>
                `
            },
            assessment: {
                title: "🧭 Апробация и маршрутизация",
                price: "по запросу",
                content: `
                    <h4>Из чего состоит апробация:</h4>
                    <ul>
                        <li>Короткие шкалы/опросники и беседа</li>
                        <li>Определение степени вовлечённости и созависимых паттернов</li>
                        <li>Персональная дорожная карта на 1–3 месяца</li>
                        <li>Связка с вебинарами, группами, консультантами</li>
                    </ul>
                    <h4>Результат:</h4>
                    <p>Чёткие шаги и контакты, чтобы не терять время и двигаться безопасно.</p>
                `
            },
            emergency: {
                title: "💬 Экстренная психологическая поддержка",
                price: "по запросу",
                content: `
                    <h4>Что включает экстренная поддержка:</h4>
                    <ul>
                        <li>Немедленная оценка ситуации и рисков</li>
                        <li>Короткие кризисные интервенции для стабилизации</li>
                        <li>Организация безопасной среды и план безопасности</li>
                        <li>Связь с ближайшими ресурсами поддержки (кураторы, группы)</li>
                        <li>При необходимости — направляющие контакты для медицинской помощи</li>
                    </ul>

                    <h4>Показания:</h4>
                    <p>Острый эмоциональный или семейный кризис, угроза саморазрушительного поведения, необходимость немедленной поддержки.</p>

                    <h4>Длительность:</h4>
                    <p>Короткие сессии и поддержка в первые 1–7 дней, затем маршрутизация в долгосрочную работу по потребностям.</p>

                    <h4>Результат:</h4>
                    <p>Стабилизация эмоционального состояния, снижение остроты конфликта, чёткие шаги для дальнейшей работы.</p>
                `
            },
            course: {
                title: "🧠 Интенсивный курс реабилитации",
                price: "от 45 000 ₽/Курс",
                content: `
                    <h4>Программа реабилитации включает:</h4>
                    <ul>
                        <li>Индивидуальная психотерапия</li>
                        <li>Групповые терапевтические сессии</li>
                        <li>12-шаговая программа</li>
                        <li>Когнитивно-поведенческая терапия</li>
                        <li>Арт-терапия и музыкотерапия</li>
                        <li>Физические упражнения и спорт</li>
                        <li>Трудотерапия</li>
                    </ul>
                    
                    <h4>Этапы программы:</h4>
                    <p><strong>1-й месяц:</strong> Адаптация, работа с мотивацией<br>
                    <strong>2-3 месяц:</strong> Глубокая психотерапия<br>
                    <strong>4-6 месяц:</strong> Подготовка к возвращению в социум</p>
                    
                    <h4>Условия проживания:</h4>
                    <p>Комфортабельные палаты, 3-разовое питание, медицинский контроль, досуговые мероприятия.</p>
                `
            },
            outpatient: {
                title: "🏥 Амбулаторное лечение",
                price: "от 12 000 ₽/Курс", 
                content: `
                    <h4>Амбулаторная программа включает:</h4>
                    <ul>
                        <li>Регулярные встречи с психологом и куратором</li>
                        <li>Индивидуальные консультации психолога</li>
                        <li>Групповые занятия (2-3 раза в неделю)</li>
                        <li>Медикаментозная поддержка при необходимости</li>
                        <li>Оценка состояния и семейной динамики, при необходимости направление на медико-диагностические исследования</li>
                        <li>Кризисная поддержка 24/7</li>
                    </ul>
                    
                    <h4>Преимущества:</h4>
                    <p>Сохранение трудовой деятельности, поддержка семейных связей, гибкий график посещений, доступная стоимость.</p>
                    
                    <h4>Подходит для:</h4>
                    <p>Пациентов с высокой мотивацией, стабильной социальной поддержкой, начальной стадией зависимости.</p>
                    
                    <h4>График:</h4>
                    <p>Посещения 2-3 раза в неделю по 2-3 часа. Продолжительность курса от 6 месяцев до 1 года.</p>
                `
            },
            family: {
                title: "👪 Семейная терапия",
                price: "от 3 500 ₽/сессия",
                content: `
                    <h4>Семейная терапия включает:</h4>
                    <ul>
                        <li>Работа с созависимостью членов семьи</li>
                        <li>Восстановление доверия в отношениях</li>
                        <li>Обучение здоровому общению</li>
                        <li>Проработка семейных травм</li>
                        <li>Профилактика рецидивов</li>
                        <li>Группы поддержки для родственников</li>
                    </ul>
                    
                    <h4>Форматы работы:</h4>
                    <p><strong>Индивидуальные сессии:</strong> работа с отдельными членами семьи<br>
                    <strong>Семейные сессии:</strong> совместная работа всей семьи<br>
                    <strong>Группы поддержки:</strong> встречи с другими семьями</p>
                    
                    <h4>Результат:</h4>
                    <p>Восстановление здоровых отношений в семье, снижение уровня стресса, создание поддерживающей среды для выздоровления.</p>
                `
            },
            adaptation: {
                title: "🏢 Социальная адаптация",
                price: "от 25 000 ₽/Курс",
                content: `
                    <h4>Программа социальной адаптации:</h4>
                    <ul>
                        <li>Профориентация и помощь в трудоустройстве</li>
                        <li>Восстановление документов</li>
                        <li>Правовая поддержка</li>
                        <li>Тренинги социальных навыков</li>
                        <li>Финансовая грамотность</li>
                        <li>Поиск жилья и бытовая адаптация</li>
                        <li>Восстановление социальных связей</li>
                    </ul>
                    
                    <h4>Этапы адаптации:</h4>
                    <p><strong>1-3 месяц:</strong> Базовая адаптация, документооборот<br>
                    <strong>4-8 месяц:</strong> Поиск работы, профобучение<br>
                    <strong>9-12 месяц:</strong> Самостоятельная жизнь с поддержкой</p>
                    
                    <h4>Поддержка:</h4>
                    <p>Персональный куратор, группы взаимопомощи, горячая линия, регулярные встречи со специалистами.</p>
                `
            },
            prevention: {
                title: "🛡️ Профилактика срывов",
                price: "от 8 000 ₽/Курс",
                content: `
                    <h4>Программа профилактики включает:</h4>
                    <ul>
                        <li>Регулярные встречи с психологом</li>
                        <li>Группы поддержки и взаимопомощи</li>
                        <li>Мониторинг психологического состояния</li>
                        <li>Экстренная помощь при кризисах</li>
                        <li>Работа с триггерами и стрессами</li>
                        <li>Развитие здоровых копинг-стратегий</li>
                        <li>Планирование досуга и активностей</li>
                    </ul>
                    
                    <h4>Методы работы:</h4>
                    <p>Когнитивно-поведенческая терапия, майндфулнесс, техники релаксации, работа с эмоциями.</p>
                    
                    <h4>Доступность:</h4>
                    <p>Круглосуточная горячая линия, экстренные выезды, онлайн-консультации, гибкий график встреч.</p>
                    
                    <h4>Длительность:</h4>
                    <p>Пожизненная поддержка с различной интенсивностью в зависимости от потребностей.</p>
                `
            },
            correction: {
                title: "🧭 Психологическая коррекция и работа с созависимостью",
                price: "по запросу",
                content: `
                    <h4>Методы работы:</h4>
                    <ul>
                        <li>Индивидуальная терапия (КПТ, Схемотерапия)</li>
                        <li>Семейные и системные методы</li>
                        <li>Групповая терапия и программы поддержки</li>
                        <li>Гипнотерапия и работа с внутренними ресурсами</li>
                        <li>Планирование изменений и закрепление навыков</li>
                    </ul>

                    <h4>Подготовка к работе:</h4>
                    <p>Оценка истории отношений, мотивации и ресурсов. Совместная выработка целей терапии и ожидаемых шагов.</p>

                    <h4>Противопоказания и ограничения:</h4>
                    <p>Тяжёлые психотические состояния, острая угроза жизни — в таких случаях требуется медицинская помощь и оценка специалиста.</p>

                    <h4>Результат:</h4>
                    <p>Снижение созависимых реакций, восстановление личных границ, улучшение коммуникации и качества жизни семьи.</p>
                `
            },
            hypnotherapy: {
                title: "🧘 Гипнотерапия и психологическая коррекция",
                price: "от 18 000 ₽/курс",
                content: `
                    <h4>Методы гипнотерапии в Брянске:</h4>
                    <ul>
                        <li><strong>Метод Довженко</strong> - метод глубинной психологической коррекции</li>
                        <li><strong>Эриксоновский гипноз</strong> - мягкое недирективное воздействие</li>
                        <li><strong>НЛП-терапия</strong> - нейролингвистическое программирование</li>
                        <li><strong>Регрессивная терапия</strong> - работа с причинами зависимости</li>
                        <li><strong>Аверсивная терапия</strong> - формирование отвращения к ПАВ</li>
                        <li><strong>Якорная техника</strong> - установка позитивных программ</li>
                    </ul>
                    
                    <h4>Этапы гипнотерапии:</h4>
                    <p><strong>1 сессия:</strong> Диагностика внушаемости, мотивационная беседа<br>
                    <strong>2-3 сессия:</strong> Подготовительная гипнотерапия, релаксация<br>
                    <strong>4 сессия:</strong> Основная коррекция, установка программ<br>
                    <strong>5 сессия:</strong> Закрепление результата, самогипноз</p>
                    
                    <h4>Преимущества метода:</h4>
                    <p>Отсутствие химического воздействия, индивидуальный подход, работа с психологическими причинами, возможность коррекции.</p>
                    
                    <h4>Показания:</h4>
                    <p>Алкогольная зависимость, никотиновая зависимость, игромания, пищевая зависимость, невротические расстройства.</p>
                    
                    <h4>Противопоказания:</h4>
                    <p>Шизофрения, эпилепсия, тяжелые депрессивные состояния, алкогольное опьянение, нежелание пациента.</p>
                    
                    <h4>Срок действия:</h4>
                    <p>1-3 года по выбору пациента. Возможность продления эффекта или корректирующих сеансов по необходимости.</p>
                    
                    <h4>Стоимость в Брянске:</h4>
                    <p><strong>Довженко:</strong> 18 000-28 000 ₽ | <strong>Эриксоновский гипноз:</strong> 20 000-35 000 ₽<br>
                    <strong>НЛП-терапия:</strong> 22 000-38 000 ₽ | <strong>Комплексный курс:</strong> 25 000-45 000 ₽</p>
                `
            }
        };

        // Footer modal data
        const footerData = {
            privacy: {
                title: "🔒 Политика конфиденциальности",
                content: `
                    <div style="padding: 20px; line-height: 1.6;">
                        <h3>Политика конфиденциальности проекта ОПОРА</h3>
                        
                        <div style="background: #f4d03f; border: 1px solid #000; padding: 20px; margin: 20px 0; ">
                            <h4 style="margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">📞 Анонимность гарантирована!</h4>
                            <p style="margin-bottom: 10px; font-weight: 500;">Консультации и терапии проводятся конфиденциально; персональные данные не разглашаются.</p>
                            <div style="display: grid; grid-template-columns: 1fr; gap: 8px; font-size: 14px;">
                                <p style="margin: 0;">• Использование криптографической защиты</p>
                                <p style="margin: 0;">• Контроль за действиями с персональными данными</p>
                                <p style="margin: 0;">• Обучение персонала правилам обработки персональных данных</p>
                            </div>
                            
                            <h5 style="margin: 15px 0 10px 0; font-size: 16px;">6. Медицинская тайна</h5>
                            <p style="margin-bottom: 8px; font-size: 14px;">Центр гарантирует соблюдение медицинской тайны. Информация о состоянии здоровья пациента не разглашается третьим лицам без письменного согласия пациента, за исключением случаев, предусмотренных законодательством.</p>
                            
                            <h5 style="margin: 15px 0 10px 0; font-size: 16px;">7. Контактная информация</h5>
                            <p style="margin-bottom: 5px; font-size: 14px;">По вопросам обработки персональных данных обращайтесь:</p>
                            <p style="margin: 3px 0; font-size: 14px;"><strong>Email:</strong> ya@laik14.ru</p>
                            <p style="margin: 3px 0; font-size: 14px;"><strong>Телефон:</strong> +7 (919) 207-14-24</p>
                            <p style="margin: 3px 0; font-size: 14px;"><strong>Адрес:</strong> г. Брянск, ул. Центральная, д. 1в</p>
                        </div>
                        
                        <h4>1. Общие положения</h4>
                        <p>Проект ОПОРА гарантирует конфиденциальность всех обращений в соответствии с ФЗ "О персональных данных" №152-ФЗ.</p>
                        
                        <h4>2. Конфиденциальность и анонимность</h4>
                        <p>• Консультации проводятся конфиденциально<br>
                        • Возможна помощь с использованием псевдонима при необходимости<br>
                        • Информация не передаётся третьим лицам без вашего согласия</p>
                        
                        <h4>3. Защита данных</h4>
                        <p>• Современные системы шифрования<br>
                        • Ограниченный доступ к базе данных<br>
                        • Регулярное обновление системы безопасности<br>
                        • Соблюдение врачебной тайны</p>
                        
                        <h4>4. Согласие на обработку данных</h4>
                        <p>Обработка персональных данных осуществляется только с письменного согласия пациента или его законного представителя.</p>
                    </div>
                `
            },
            licenses: {
                title: "📜 Лицензии и сертификаты",
                content: `
                    <div style="padding: 20px;">
                        <h3>Лицензии и сертификаты центра "Возрождение"</h3>
                        
                        <div style="background: #f4d03f; border: 1px solid #000; padding: 20px; margin: 20px 0; ">
                            <h4 style="margin-bottom: 15px; font-size: 20px;">🏥 Лицензия на медицинскую деятельность</h4>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; font-size: 16px;">
                                <div><strong>Номер лицензии:</strong><br>ЛО-32-01-002847</div>
                                <div><strong>Дата выдачи:</strong><br>15 марта 2023 года</div>
                                <div><strong>Выдана:</strong><br>Министерством здравоохранения РФ</div>
                                <div><strong>Действительна:</strong><br>бессрочно</div>
                            </div>
                            <div style="margin-top: 15px; padding: 10px; background: rgba(255,255,255,0.3); border: 1px solid #000;">
                                        <strong>Виды деятельности:</strong> психологическая помощь, семейная терапия, группы поддержки, образовательные программы и онлайн‑консультации
                            </div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin: 20px 0;">
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;">👨‍⚕️ Главный врач</h4>
                                <p><strong>Иванов Сергей Петрович</strong></p>
                                <p>• Клинический психолог / специалист по созависимости<br>
                                • Стаж работы: 22 года<br>
                                • Сертификат № НАР-2847-2023<br>
                                • Действителен до: 15.03.2028<br>
                                • Повышение квалификации: 2024<br>
                                • Прием: Брянск, Калуга</p>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;">🧠 Главный психотерапевт</h4>
                                <p><strong>Петрова Елена Ивановна</strong></p>
                                <p>• Врач-психотерапевт высшей категории<br>
                                • Стаж работы: 18 лет<br>
                                • Сертификат № ПСИ-1847-2023<br>
                                • Действителен до: 20.06.2028<br>
                                • КПТ-терапевт, сертификат АКПТ<br>
                                • Прием: Брянск, Тула</p>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;">🔬 Заведующий лабораторией</h4>
                                <p><strong>Сидоров Андрей Михайлович</strong></p>
                                <p>• Врач лабораторной диагностики<br>
                                • Стаж работы: 15 лет<br>
                                • Сертификат № ЛАБ-3284-2023<br>
                                • Действителен до: 10.09.2028<br>
                                • Токсикология, биохимия<br>
                                • Анализы во всех филиалах</p>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;">👩‍⚕️ Клинический психолог (Тула)</h4>
                                <p><strong>Козлова Анна Владимировна</strong></p>
                                <p>• Клинический психолог, специалист по созависимости<br>
                                • Стаж работы: 16 лет<br>
                                • Сертификат № ПСИ-7184-2023<br>
                                • Действителен до: 22.07.2028<br>
                                • Кризисная поддержка, семейная терапия<br>
                                • Прием: Тула, Новомосковск</p>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;">🧑‍⚕️ Врач-психиатр (Орёл)</h4>
                                <p><strong>Морозов Игорь Николаевич</strong></p>
                                <p>• Врач-психиатр высшей категории<br>
                                • Стаж работы: 20 лет<br>
                                • Сертификат № ПСХ-5947-2023<br>
                                • Действителен до: 11.11.2028<br>
                                • Двойная диагностика<br>
                                • Прием: Орёл, Курск</p>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;">👨‍⚕️ Клинический психолог (Екатеринбург)</h4>
                                <p><strong>Волков Дмитрий Александрович</strong></p>
                                <p>• Клинический психолог<br>
                                • Стаж работы: 12 лет<br>
                                • Сертификат № ПСИ-3629-2024<br>
                                • Действителен до: 05.04.2029<br>
                                • Работа с тяжёлыми семейными случаями<br>
                                • Прием: Екатеринбург</p>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;">👩‍⚕️ Врач-психотерапевт (Чебоксары)</h4>
                                <p><strong>Федорова Ольга Сергеевна</strong></p>
                                <p>• Врач-психотерапевт первой категории<br>
                                • Стаж работы: 14 лет<br>
                                • Сертификат № ПСИ-2756-2024<br>
                                • Действителен до: 18.02.2029<br>
                                • Семейная терапия<br>
                                • Прием: Чебоксары</p>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;">🔬 Врач-токсиколог</h4>
                                <p><strong>Николаев Павел Иванович</strong></p>
                                <p>• Врач-токсиколог высшей категории<br>
                                • Стаж работы: 19 лет<br>
                                • Сертификат № ТОК-4851-2023<br>
                                • Действителен до: 30.09.2028<br>
                                • Неотложная токсикология<br>
                                • Консультации во всех городах</p>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;">🧠 Нейропсихолог</h4>
                                <p><strong>Смирнова Татьяна Петровна</strong></p>
                                <p>• Клинический психолог<br>
                                • Стаж работы: 11 лет<br>
                                • Сертификат № НПС-6147-2024<br>
                                • Действителен до: 25.06.2029<br>
                                • Когнитивная реабилитация<br>
                                • Онлайн консультации</p>
                            </div>
                        </div>
                        
                        <div style="background: #fff; border: 1px solid #000; margin: 20px 0; ">
                            <h4 style="background: #f4d03f; padding: 15px; margin: 0; border-bottom: 1px solid #000;">🏢 Разрешения и аккредитация</h4>
                            <div style="padding: 15px;">
                                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px;">
                                    <div>
                                        <strong>Санитарно-эпидемиологическое заключение</strong><br>
                                        № 32.БР.01.000.М.000847.03.23<br>
                                        от 15.03.2023
                                    </div>
                                    <div>
                                        <strong>Заключение о пожарной безопасности</strong><br>
                                        № 32-4-7-847<br>
                                        от 20.03.2023
                                    </div>
                                    <div>
                                        <strong>Членство в профильных профессиональных объединениях</strong><br>
                                        Удостоверение № АНР-2847<br>
                                        с 2010 года
                                    </div>
                                    <div>
                                        <strong>Страховка профессиональной ответственности</strong><br>
                                        Полис № 32-МЕД-2847-2024<br>
                                        до 31.12.2025
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div style="background: #f4d03f; border: 1px solid #000; padding: 15px; text-align: center; margin: 20px 0;">
                            <h4>✅ Профессиональный подход</h4>
                            <p style="margin: 5px 0;">Все специалисты имеют профильное психологическое образование</p>
                            <p style="margin: 5px 0; font-size: 14px;">Регулярное повышение квалификации и участие в профессиональных конференциях</p>
                        </div>
                    </div>
                `
            },
            reviews: {
                title: "⭐ Отзывы о проекте ОПОРА",
                content: `
                    <div style="padding: 20px;">
                        <h3>Отзывы участников проекта ОПОРА</h3>
                        
                        <div class="reviews-carousel-container" style="position: relative; margin: 20px 0;">
                            <div class="reviews-carousel" style="position: relative; overflow: hidden; border: 1px solid #000; background: #fff;">
                                <div class="reviews-track" style="display: flex; transition: transform 0.5s ease;" id="reviewsTrack">
                                    <div class="review-card" style="min-width: 100%; padding: 30px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">Е</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Елена, Брянск</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Личные консультации</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "Благодарна проекту ОПОРА за поддержку в трудный период. Индивидуальные консультации помогли разобраться в себе, наладить отношения с близкими. Отдельное спасибо психологу Ирине за профессионализм."
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: индивидуальное консультирование, 3 месяца
                                        </div>
                                    </div>
                                    
                                    <div class="review-card" style="min-width: 100%; padding: 30px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">С</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Светлана и Андрей, Тула</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Семейное консультирование</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "Семейные консультации помогли нам преодолеть кризис в отношениях. Научились слышать друг друга, решать конфликты конструктивно. Теперь регулярно посещаем группы поддержки для семейных пар."
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: семейное консультирование + группы поддержки
                                        </div>
                                    </div>
                                    
                                    <div class="review-card" style="min-width: 100%; padding: 30px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">И</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Игорь, 28 лет</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Поддержка и восстановление семьи</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "Прошел курс поддержки: работа с созависимостью и восстановлением семьи. Сейчас жизнь налажена, есть работа и семья. Благодарю команду за профессиональную помощь."
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: стабилизация + курс восстановления — 6 месяцев
                                        </div>
                                    </div>
                                    
                                    <div class="review-card" style="min-width: 100%; padding: 30px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">Т</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Татьяна, 42 года (Тула)</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Психологическая коррекция (метод Довженко)</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "Проходила глубокую психологическую коррекцию методом Довженко. Очень эффективно — чувствую себя лучше и увереннее. Врачи профессионалы высшего класса."
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: психологическая коррекция на 2 года (по индивидуальной договорённости)
                                        </div>
                                    </div>
                                    
                                    <div class="review-card" style="min-width: 100%; padding: 30px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">В</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Виктор, 31 год (Орёл)</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Лечение сложных зависимостей и поддержка</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "Проходил лечение при длительной зависимости. Команда помогла стабилизировать состояние и начать реабилитацию — это дало новую жизнь."
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: стабилизация + медикаментозная поддержка при показаниях + курс восстановления — 5 месяцев
                                        </div>
                                    </div>
                                    
                                    <div class="review-card" style="min-width: 100%; padding: 30px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">Д</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Дмитрий, 45 лет (Екатеринбург)</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Поддержка при тяжёлых зависимостях</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "Пил 20 лет, последние 5 лет - ежедневно. Жена подала на развод. Команда врачей буквально вытащила меня с того света. Сейчас трезвый 3 года, восстановил семью!"
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: экстренная стабилизация 10 дней + медико-психологические методы + семейная терапия
                                        </div>
                                    </div>
                                    
                                    <div class="review-card" style="min-width: 100%; padding: 30px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">Н</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Наталья, 39 лет (Чебоксары)</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Амбулаторное лечение</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "Работаю в школе, поэтому стационар не подходил. Амбулаторная программа идеально подошла! Посещала сессии вечером, никто не догадывался о моей проблеме."
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: амбулаторное лечение 8 месяцев + групповая терапия
                                        </div>
                                    </div>
                                    
                                    <div class="review-card" style="min-width: 100%; padding: 30px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">С</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Сергей, 26 лет (Калуга)</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Лечение солевой зависимости</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "Употреблял соли 2 года, дошёл до психоза. Родители нашли этот центр через интернет. Лечили и тело, и психику. Особая благодарность психологу за терпение!"
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: медицинская стабилизация + медикаментозная поддержка при показаниях + курс восстановления — 4 месяца
                                        </div>
                                    </div>
                                    
                                    <div class="review-card" style="min-width: 100%; padding: 30px 80px 60px 80px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">Л</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Людмила, 48 лет (Новомосковск)</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Лечение игровой зависимости</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "Проиграла в казино квартиру, машину, чуть семью не потеряла. Думала, что игромания - это не проблема. Здесь мне помогли понять природу компульсивного поведения и начали восстановление. Спасибо за возвращение к нормальной жизни!"
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: когнитивно-поведенческая терапия + контроль импульсов + семейная терапия
                                        </div>
                                    </div>
                                    
                                    <div class="review-card" style="min-width: 100%; padding: 30px 80px 60px 80px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">Е</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Елена, 33 года (Брянск)</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Поддержка женщин при зависимости</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "После развода начала пить каждый день. Боялась, что детей заберут. В центре нашла поддержку и понимание. Отдельная благодарность женской группе поддержки - там поняла, что не одна с такой проблемой."
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: женская группа поддержки + индивидуальная терапия + работа с травмой
                                        </div>
                                    </div>
                                    
                                    <div class="review-card" style="min-width: 100%; padding: 30px 80px 60px 80px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">Р</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Роман, 41 год (Калуга)</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Поддержка при комплексных зависимостях</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "Проходил комплексную программу при тяжёлой зависимости. Медицинская стабилизация и долгосрочная реабилитация дали возможность вернуться к нормальной жизни."
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: длительная стабилизация + медикаментозная поддержка при показаниях + курс восстановления — 8 месяцев
                                        </div>
                                    </div>
                                    
                                    <div class="review-card" style="min-width: 100%; padding: 30px 80px 60px 80px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">А</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Андрей, 29 лет (Чебоксары)</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Лечение спайсовой зависимости</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "Проходил комплексную поддержку и семейную терапию. Родители обратились за помощью, и со временем мы восстановили общение и режим. Важно, что команда работала бережно и без осуждения."
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: специализированная медицинная и психотерапевтическая поддержка при синтетических зависимостях + восстановление когнитивных функций
                                        </div>
                                    </div>
                                    
                                    <div class="review-card" style="min-width: 100%; padding: 30px 80px 60px 80px; box-sizing: border-box;">
                                        <div class="review-header" style="display: flex; align-items: center; margin-bottom: 20px;">
                                            <div class="review-avatar" style="width: 60px; height: 60px; border-radius: 50%; background: #f4d03f; border: 1px solid #000; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin-right: 15px;">О</div>
                                            <div class="review-info">
                                                <h4 style="margin: 0 0 5px 0; font-size: 18px; color: #000;">Ольга (мама пациента)</h4>
                                                <div class="review-meta" style="font-size: 14px; color: #666; margin-bottom: 5px;">Поддержка семьи при зависимости</div>
                                                <div class="review-rating" style="color: #f4d03f; font-size: 16px;">⭐⭐⭐⭐⭐</div>
                                            </div>
                                        </div>
                                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 15px; font-style: italic;">
                                            "Семейная работа и системный подход помогли вернуть сына к жизни: восстановилась работа, отношения в семье улучшились. Благодарны за внимательную и профессиональную помощь."
                                        </div>
                                        <div class="review-diagnosis" style="background: #f5f5f5; border: 1px solid #ddd; padding: 10px; border-radius: 5px; font-size: 14px; color: #666;">
                                            Программа: стабилизация + курс восстановления 6 месяцев + работа с семьей + социальная адаптация
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="carousel-arrows carousel-prev" onclick="moveReviewCarousel(-1)">❮</div>
                                <div class="carousel-arrows carousel-next" onclick="moveReviewCarousel(1)">❯</div>
                            </div>
                            
                            <div class="carousel-nav" id="reviewsNav">
                                <div class="carousel-dot active" onclick="goToReviewSlide(0)"></div>
                                <div class="carousel-dot" onclick="goToReviewSlide(1)"></div>
                                <div class="carousel-dot" onclick="goToReviewSlide(2)"></div>
                                <div class="carousel-dot" onclick="goToReviewSlide(3)"></div>
                                <div class="carousel-dot" onclick="goToReviewSlide(4)"></div>
                                <div class="carousel-dot" onclick="goToReviewSlide(5)"></div>
                                <div class="carousel-dot" onclick="goToReviewSlide(6)"></div>
                                <div class="carousel-dot" onclick="goToReviewSlide(7)"></div>
                                <div class="carousel-dot" onclick="goToReviewSlide(8)"></div>
                                <div class="carousel-dot" onclick="goToReviewSlide(9)"></div>
                                <div class="carousel-dot" onclick="goToReviewSlide(10)"></div>
                                <div class="carousel-dot" onclick="goToReviewSlide(11)"></div>
                                <div class="carousel-dot" onclick="goToReviewSlide(12)"></div>
                            </div>
                        </div>
                        
                        <div style="background: #f4d03f; border: 1px solid #000; padding: 15px; margin: 20px 0; text-align: center;">
                            <h4>Оценка участников проекта</h4>
                            <div style="font-size: 24px; margin: 10px 0;">⭐⭐⭐⭐⭐</div>
                            <p><strong>4.9 из 5</strong> на основе 347 отзывов</p>
                            <p style="font-size: 14px; margin-top: 10px; color: #000;">Отзывы собраны из всех филиалов: Брянск, Тула, Орёл, Калуга, Новомосковск</p>
                        </div>
                    </div>
                `
            },
            faq: {
                title: "❓ Часто задаваемые вопросы",
                content: `
                    <div style="padding: 20px;">
                        <h3>Часто задаваемые вопросы</h3>
                        
                        <div class="faq-accordion" style="margin-top: 20px;">
                            <div class="faq-item" style="border: 1px solid #000; margin-bottom: 10px; background: #fff; ">
                                <div class="faq-header" onclick="toggleFaqItem(this)" style="background: #f4d03f; padding: 15px; cursor: pointer; border-bottom: 1px solid #000; display: flex; justify-content: space-between; align-items: center; font-weight: bold; transition: all 0.15s ease;">
                                    <span>❓ Как обеспечивается конфиденциальность в проекте ОПОРА?</span>
                                    <span class="faq-toggle" style="font-size: 18px; transition: transform 0.3s ease;">+</span>
                                </div>
                                <div class="faq-content" style="padding: 15px; display: none; border-top: 1px solid #000;">
                                    <p><strong>Мы гарантируем 100% конфиденциальность вашего обращения.</strong></p>
                                    <p><strong>Что это означает:</strong></p>
                                    <ul style="margin: 10px 0; padding-left: 20px;">
                                        <li>Все консультации проводятся <strong>строго конфиденциально</strong></li>
                                        <li>Возможно обращение под <strong>псевдонимом</strong></li>
                                        <li>Вся информация о клиентах <strong>надежно защищена</strong></li>
                                        <li>Информация <strong>не передается третьим лицам</strong> без вашего согласия</li>
                                        <li>Удобное расположение офиса, <strong>отдельный вход</strong></li>
                                        <li>Индивидуальный подход к каждому клиенту</li>
                                    </ul>
                                    <p><strong>Правовая база:</strong> Работа ведется в соответствии с ФЗ "О персональных данных" №152-ФЗ и профессиональной этикой психологического консультирования.</p>
                                </div>
                            </div>
                            
                            <div class="faq-item" style="border: 1px solid #000; margin-bottom: 10px; background: #fff; ">
                                <div class="faq-header" onclick="toggleFaqItem(this)" style="background: #f4d03f; padding: 15px; cursor: pointer; border-bottom: 1px solid #000; display: flex; justify-content: space-between; align-items: center; font-weight: bold; transition: all 0.15s ease;">
                                    <span>💰 Сколько стоит консультация?</span>
                                    <span class="faq-toggle" style="font-size: 18px; transition: transform 0.3s ease;">+</span>
                                </div>
                                <div class="faq-content" style="padding: 15px; display: none; border-top: 1px solid #000;">
                                    <p><strong>Стоимость услуг проекта ОПОРА (цены актуальны на 2025 год):</strong></p>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">👥 Индивидуальные консультации:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Брянск, Тула:</strong> 8 000-12 000₽/Консультация</li>
                                            <li><strong>Орёл, Калуга:</strong> 7 500-11 500₽/Консультация</li>
                                        </ul>
                                    </div>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">� Групповая работа:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Группа поддержки:</strong> 2 500₽/Встреча</li>
                                            <li><strong>Семейная консультация:</strong> 12 000-25 000₽/Курс</li>
                                            <li><strong>Интенсивная программа:</strong> 45 000-85 000₽/Курс</li>
                                        </ul>
                                    </div>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">🎯 Специальные программы:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Персональное сопровождение:</strong> 25 000-45 000₽/Месяц</li>
                                            <li><strong>Комплексная программа:</strong> 18 000-35 000₽/Месяц</li>
                                            <li><strong>Семейная терапия:</strong> 15 000-28 000₽/Курс</li>
                                        </ul>
                                    </div>
                                    
                                    <p style="background: #f4d03f; padding: 10px; border: 1px solid #000; margin: 15px 0;"><strong>🆓 БЕСПЛАТНО:</strong> первичная консультация специалиста, составление плана поддержки, кризисная психологическая помощь 24/7</p>
                                    
                                    <p><strong>💳 Способы оплаты:</strong> наличные, банковские карты, рассрочка до 12 месяцев</p>
                                </div>
                            </div>
                            
                            <div class="faq-item" style="border: 1px solid #000; margin-bottom: 10px; background: #fff; ">
                                <div class="faq-header" onclick="toggleFaqItem(this)" style="background: #f4d03f; padding: 15px; cursor: pointer; border-bottom: 1px solid #000; display: flex; justify-content: space-between; align-items: center; font-weight: bold; transition: all 0.15s ease;">
                                    <span>⏰ Работаете ли вы круглосуточно?</span>
                                    <span class="faq-toggle" style="font-size: 18px; transition: transform 0.3s ease;">+</span>
                                </div>
                                <div class="faq-content" style="padding: 15px; display: none; border-top: 1px solid #000;">
                                    <p><strong>Да, мы работаем 24/7 без выходных и праздников.</strong></p>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">🚑 Экстренная помощь круглосуточно:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Выезд на дом:</strong> 30-60 минут в городе, до 2 часов в области</li>
                                            <li><strong>Экстренная медицинская поддержка:</strong> в любое время суток</li>
                                            <li><strong>Вывод из запоя:</strong> даже ночью и в праздники</li>
                                            <li><strong>Психологическая поддержка:</strong> телефонные консультации 24/7</li>
                                        </ul>
                                    </div>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">🏥 Режим работы клиник:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Стационар:</strong> круглосуточно</li>
                                            <li><strong>Плановые консультации:</strong> 8:00-22:00</li>
                                            <li><strong>Сеансы психологической коррекции:</strong> 9:00-20:00</li>
                                            <li><strong>Лабораторная диагностика:</strong> 7:00-23:00</li>
                                        </ul>
                                    </div>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">📞 Контакты экстренных служб:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Основная линия:</strong> +7 (919) 207-14-24</li>
                                            <li><strong>Служба выездов:</strong> работает во всех городах</li>
                                            <li><strong>Онлайн-чат:</strong> на сайте, отвечаем в течение 5 минут</li>
                                        </ul>
                                    </div>
                                    
                                    <p style="background: #ff6b6b; color: #fff; padding: 10px; border: 1px solid #000; margin: 15px 0;"><strong>⚠️ ВАЖНО:</strong> При угрозе жизни (передозировка, суицидальные мысли) звоните немедленно! Врач выедет в течение 15-30 минут!</p>
                                </div>
                            </div>
                            
                            <div class="faq-item" style="border: 1px solid #000; margin-bottom: 10px; background: #fff; ">
                                <div class="faq-header" onclick="toggleFaqItem(this)" style="background: #f4d03f; padding: 15px; cursor: pointer; border-bottom: 1px solid #000; display: flex; justify-content: space-between; align-items: center; font-weight: bold; transition: all 0.15s ease;">
                                    <span>📋 Нужно ли согласие пациента на лечение?</span>
                                    <span class="faq-toggle" style="font-size: 18px; transition: transform 0.3s ease;">+</span>
                                </div>
                                <div class="faq-content" style="padding: 15px; display: none; border-top: 1px solid #000;">
                                    <p><strong>Да, согласие пациента обязательно для всех видов лечения.</strong></p>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">✅ Что требуется для начала лечения:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Письменное согласие</strong> на медицинское вмешательство</li>
                                            <li><strong>Паспорт</strong> (или временное удостоверение личности)</li>
                                            <li><strong>Желание пациента</strong> лечиться (основной фактор успеха)</li>
                                            <li>Для несовершеннолетних: <strong>согласие родителей/опекунов</strong></li>
                                        </ul>
                                    </div>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">🤝 Что мы делаем, если пациент не готов:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Мотивационные беседы</strong> с психологом</li>
                                            <li><strong>Работа с семьей</strong> - объяснение родственникам, как правильно убеждать</li>
                                            <li><strong>Интервенция</strong> - профессиональная помощь в убеждении</li>
                                            <li><strong>Постепенное втягивание</strong> - сначала консультации, потом лечение</li>
                                        </ul>
                                    </div>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">⚖️ Принудительное лечение:</h5>
                                        <p style="margin: 5px 0;">Возможно <strong>только по решению суда</strong> в следующих случаях:</p>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li>Совершение преступления в состоянии опьянения</li>
                                            <li>Признание судом недееспособным</li>
                                            <li>Угроза жизни окружающих</li>
                                        </ul>
                                    </div>
                                    
                                    <p style="background: #27ae60; color: #fff; padding: 10px; border: 1px solid #000; margin: 15px 0;"><strong>💡 ВАЖНО:</strong> Успех в работе над собой зависит от вашей готовности к изменениям. Мы поможем найти мотивацию и поддержим на пути к гармоничной жизни!</p>
                                </div>
                            </div>
                            
                            <div class="faq-item" style="border: 1px solid #000; margin-bottom: 10px; background: #fff; ">
                                <div class="faq-header" onclick="toggleFaqItem(this)" style="background: #f4d03f; padding: 15px; cursor: pointer; border-bottom: 1px solid #000; display: flex; justify-content: space-between; align-items: center; font-weight: bold; transition: all 0.15s ease;">
                                    <span>💝 Какие гарантии дает проект ОПОРА?</span>
                                    <span class="faq-toggle" style="font-size: 18px; transition: transform 0.3s ease;">+</span>
                                </div>
                                <div class="faq-content" style="padding: 15px; display: none; border-top: 1px solid #000;">
                                    <p><strong>Мы гарантируем профессиональный подход и поддержку на всех этапах работы.</strong></p>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">✅ Наши основные гарантии:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Профессиональная помощь</strong> от опытных специалистов</li>
                                            <li><strong>Безопасное пространство</strong> для работы с проблемой</li>
                                            <li><strong>Полная конфиденциальность</strong> - 100% защита личной информации</li>
                                            <li><strong>Квалифицированные психологи</strong> с профильным образованием</li>
                                            <li><strong>Индивидуальный подход</strong> - программа под ваши задачи</li>
                                        </ul>
                                    </div>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">🤝 Дополнительные гарантии:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Бесплатная консультация</strong> при возникновении трудностей</li>
                                            <li><strong>Постоянное сопровождение</strong> на всем пути изменений</li>
                                            <li><strong>Экстренная поддержка</strong> в кризисных ситуациях 24/7</li>
                                            <li><strong>Гибкий подход</strong> - адаптация программы под ваши потребности</li>
                                        </ul>
                                    </div>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">👥 Поддержка семьи:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Регулярные группы поддержки</strong> для всей семьи</li>
                                            <li><strong>Сообщество единомышленников</strong> - постоянный доступ</li>
                                            <li><strong>Скидка 50% на продолжение</strong> программы поддержки</li>
                                            <li><strong>Семейное консультирование</strong> в сложных ситуациях</li>
                                        </ul>
                                    </div>
                                    
                                    <p style="background: #e74c3c; color: #fff; padding: 10px; border: 1px solid #000; margin: 15px 0;"><strong>⚠️ ВАЖНО:</strong> Результат лечения зависит от желания пациента выздороветь и соблюдения всех рекомендаций врачей. Никто не может гарантировать излечение против воли пациента.</p>
                                    
                                    <p style="background: #f4d03f; padding: 10px; border: 1px solid #000; margin: 15px 0;"><strong>📋 ДОГОВОР:</strong> Все гарантии прописываются в договоре на оказание медицинских услуг и защищены российским законодательством.</p>
                                </div>
                            </div>
                            
                            <div class="faq-item" style="border: 1px solid #000; margin-bottom: 10px; background: #fff; ">
                                <div class="faq-header" onclick="toggleFaqItem(this)" style="background: #f4d03f; padding: 15px; cursor: pointer; border-bottom: 1px solid #000; display: flex; justify-content: space-between; align-items: center; font-weight: bold; transition: all 0.15s ease;">
                                    <span>🚗 В каких городах работает проект ОПОРА?</span>
                                    <span class="faq-toggle" style="font-size: 18px; transition: transform 0.3s ease;">+</span>
                                </div>
                                <div class="faq-content" style="padding: 15px; display: none; border-top: 1px solid #000;">
                                    <p><strong>Да, мы работаем в нескольких регионах центральной России и предоставляем выездные консультации.</strong></p>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">📍 Наши центры:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Брянск</strong> - главный офис, все виды консультаций и программ</li>
                                            <li><strong>Тула</strong> — индивидуальные и семейные консультации, групповые программы</li>
                                            <li><strong>Орёл</strong> - интенсивные программы поддержки</li>
                                            <li><strong>Калуга</strong> — консультации и выездная помощь</li>
                                        </ul>
                                    </div>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">� Выездные консультации доступны в городах:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Брянская область:</strong> Новозыбков, Клинцы, Дятьково, Почеп</li>
                                            <li><strong>Тульская область:</strong> Новомосковск, Алексин, Узловая, Киреевск</li>
                                            <li><strong>Орловская область:</strong> Мценск, Ливны, Елец</li>
                                            <li><strong>Калужская область:</strong> Обнинск, Малоярославец, Киров</li>
                                        </ul>
                                    </div>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">💰 Стоимость выездных консультаций:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>В пределах города:</strong> бесплатно</li>
                                            <li><strong>До 50 км от города:</strong> +1000₽</li>
                                            <li><strong>50-100 км:</strong> +2000₽</li>
                                            <li><strong>Более 100 км:</strong> +3000₽ + 30₽/км</li>
                                            <li><strong>Вечернее время (после 22:00):</strong> +1500₽</li>
                                        </ul>
                                    </div>
                                    
                                    <div style="margin: 15px 0;">
                                        <h5 style="color: #000; margin-bottom: 10px;">⏰ Время прибытия:</h5>
                                        <ul style="margin: 5px 0; padding-left: 20px;">
                                            <li><strong>Центр города:</strong> 30-60 минут</li>
                                            <li><strong>Пригород:</strong> 1-1.5 часа</li>
                                            <li><strong>Область:</strong> 1.5-3 часа</li>
                                            <li><strong>Другие регионы:</strong> договариваемся индивидуально</li>
                                        </ul>
                                    </div>
                                    
                                    <p style="background: #27ae60; color: #fff; padding: 10px; border: 1px solid #000; margin: 15px 0;"><strong>🌟 БЕСПЛАТНАЯ КОНСУЛЬТАЦИЯ:</strong> Первая встреча для знакомства и определения программы поддержки — бесплатно!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            sitemap: {
                title: "🗺️ Интерактивная карта сайта",
                content: `
                    <div style="padding: 20px;">
                        <h3 id="sitemapTitle">Карта сайта - Проект ОПОРА</h3>
                        
                        <div style="background: #f4d03f; border: 1px solid #000; padding: 15px; margin: 20px 0; text-align: center;">
                            <h4>🌍 Выберите ваш город для просмотра информации</h4>
                            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin: 15px 0;">
                                <button onclick="updateSitemapForCity('bryansk')" style="background: #fff; border: 1px solid #000; padding: 8px 15px; cursor: pointer;  font-weight: bold;" id="sitemap-bryansk">Брянск</button>
                                <button onclick="updateSitemapForCity('tula')" style="background: #fff; border: 1px solid #000; padding: 8px 15px; cursor: pointer;  font-weight: bold;" id="sitemap-tula">Тула</button>
                                <button onclick="updateSitemapForCity('novomoskovsk')" style="background: #fff; border: 1px solid #000; padding: 8px 15px; cursor: pointer;  font-weight: bold;" id="sitemap-novomoskovsk">Новомосковск</button>
                                <button onclick="updateSitemapForCity('kaluga')" style="background: #fff; border: 1px solid #000; padding: 8px 15px; cursor: pointer;  font-weight: bold;" id="sitemap-kaluga">Калуга</button>
                                <button onclick="updateSitemapForCity('orel')" style="background: #fff; border: 1px solid #000; padding: 8px 15px; cursor: pointer;  font-weight: bold;" id="sitemap-orel">Орёл</button>
                            </div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;">
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;">🏠 Основные разделы</h4>
                                <div style="line-height: 2;">
                                    <p><a href="#home" onclick="closeFooterModal(); return true;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🏡 Главная страница</a></p>
                                    <p><a href="#services" onclick="closeFooterModal(); return true;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">💊 Услуги проекта</a></p>
                                    <p><a href="#about" onclick="closeFooterModal(); return true;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🏥 О проекте</a></p>
                                    <p><a href="#contact" onclick="closeFooterModal(); return true;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0;">📞 Контакты</a></p>
                                </div>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;" id="sitemapServicesTitle">💊 Услуги в Брянске</h4>
                                <div style="line-height: 2;">
                                    <p><a href="#services" onclick="closeFooterModal(); openModal('emergency'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🧪 Экстренная поддержка</a></p>
                                    <p><a href="#services" onclick="closeFooterModal(); openModal('course'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🧠 Интенсивный курс</a></p>
                                    <p><a href="#services" onclick="closeFooterModal(); openModal('correction'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🔒 Психологическая коррекция</a></p>
                                    <p><a href="#services" onclick="closeFooterModal(); openModal('family'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">👪 Семейная терапия</a></p>
                                    <p><a href="#services" onclick="closeFooterModal(); openModal('outpatient'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🏥 Амбулаторное лечение</a></p>
                                    <p><a href="#services" onclick="closeFooterModal(); openModal('adaptation'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0;">🏢 Социальная адаптация</a></p>
                                </div>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;">🔗 Полезная информация</h4>
                                <div style="line-height: 2;">
                                    <p><a href="#" onclick="openFooterModal('privacy'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🔒 Политика конфиденциальности</a></p>
                                    <p><a href="#" onclick="openFooterModal('licenses'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">📜 Лицензии и сертификаты</a></p>
                                    <p><a href="#" onclick="openFooterModal('reviews'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">⭐ Отзывы о проекте</a></p>
                                    <p><a href="#" onclick="openFooterModal('faq'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">❓ Часто задаваемые вопросы</a></p>
                                    <p><a href="#treatment" onclick="closeFooterModal(); return true;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0;">📋 Этапы взаимодействия</a></p>
                                </div>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;" id="sitemapContactTitle">📞 Контакты в Брянске</h4>
                                <div style="line-height: 2;" id="sitemapContactInfo">
                                    <p><a href="tel:+7-919-207-14-24" style="color: #27ae60; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">📞 +7 (919) 207-14-24</a></p>
                                    <p><a href="mailto:ya@laik14.ru" style="color: #3498db; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">📧 ya@laik14.ru</a></p>
                                    <p><a href="#contact" onclick="closeFooterModal(); openContactModal('address'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">📍 ул. Центральная, д. 1в</a></p>
                                    <p><a href="#contact" onclick="closeFooterModal(); openContactModal('schedule'); return false;" style="color: #333; text-decoration: none; font-weight: 500; display: block; padding: 5px 0;">🕐 Режим работы: 24/7</a></p>
                                </div>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;" id="sitemapSpecialtyTitle">🏥 Специализация в Брянске</h4>
                                <div style="line-height: 2;" id="sitemapSpecialtyInfo">
                                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🍷 Работа с зависимостями и созависимостью</p>
                                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">💊 Работа с зависимостью и созависимостью</p>
                                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🎰 Лечение игромании</p>
                                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🚑 Экстренная помощь 24/7</p>
                                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🏠 Выезд на дом</p>
                                    <p style="color: #333; display: block; padding: 5px 0;">🔒 Анонимное лечение</p>
                                </div>
                            </div>
                            
                            <div style="border: 1px solid #000; padding: 15px; background: #fff; ">
                                <h4 style="background: #f4d03f; margin: -15px -15px 15px -15px; padding: 15px; border-bottom: 1px solid #000;">📊 Статистика и цены</h4>
                                <div style="line-height: 2;" id="sitemapPriceInfo">
                                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">💰 Экстренная поддержка: от 8 000₽/Консультация</p>
                                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🏥 Реабилитация: от 45 000₽/Курс</p>
                                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">🔒 Психологическая коррекция: от 15 000₽</p>
                                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">⭐ Эффективность: 85%</p>
                                    <p style="color: #333; display: block; padding: 5px 0; border-bottom: 1px solid #eee;">👥 Пациентов: 2500+</p>
                                    <p style="color: #333; display: block; padding: 5px 0;">📅 Опыт работы: 15+ лет</p>
                                </div>
                            </div>
                        </div>
                        
                        <div style="background: #27ae60; color: #fff; border: 1px solid #000; padding: 20px; margin: 20px 0; text-align: center; ">
                            <h4 style="margin-bottom: 15px;">🌟 Быстрые действия</h4>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                                <button onclick="closeFooterModal(); openContactModal('phone');" style="background: #fff; color: #333; border: 1px solid #000; padding: 12px 20px; cursor: pointer; font-weight: bold; ">📞 ПОЗВОНИТЬ СЕЙЧАС</button>
                                <button onclick="closeFooterModal(); openContactModal('email');" style="background: #fff; color: #333; border: 1px solid #000; padding: 12px 20px; cursor: pointer; font-weight: bold; ">📧 НАПИСАТЬ</button>
                                <button onclick="closeFooterModal(); openContactModal('address');" style="background: #fff; color: #333; border: 1px solid #000; padding: 12px 20px; cursor: pointer; font-weight: bold; ">📍 ПОКАЗАТЬ АДРЕС</button>
                                <button onclick="closeFooterModal(); openModal('emergency');" style="background: #fff; color: #333; border: 1px solid #000; padding: 12px 20px; cursor: pointer; font-weight: bold; ">� ПОЛУЧИТЬ ПОДДЕРЖКУ</button>
                            </div>
                        </div>
                        
                        <div style="background: #f4d03f; border: 1px solid #000; padding: 20px; margin: 20px 0; text-align: center; ">
                            <h4 id="sitemapGeographyTitle">🌍 География проекта ОПОРА</h4>
                            <p style="margin: 10px 0;">Психологическая поддержка и сопровождение для семей в центральной России</p>
                            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin: 15px 0;">
                                <span onclick="updateSitemapForCity('bryansk'); changeCityContent('bryansk', event);" style="background: #fff; border: 1px solid #000; padding: 5px 10px; cursor: pointer; font-size: 14px; display: inline-block;">🏙️ Брянск</span>
                                <span onclick="updateSitemapForCity('tula'); changeCityContent('tula', event);" style="background: #fff; border: 1px solid #000; padding: 5px 10px; cursor: pointer; font-size: 14px; display: inline-block;">🏛️ Тула</span>
                                <span onclick="updateSitemapForCity('novomoskovsk'); changeCityContent('novomoskovsk', event);" style="background: #fff; border: 1px solid #000; padding: 5px 10px; cursor: pointer; font-size: 14px; display: inline-block;">🏭 Новомосковск</span>
                                <span onclick="updateSitemapForCity('kaluga'); changeCityContent('kaluga', event);" style="background: #fff; border: 1px solid #000; padding: 5px 10px; cursor: pointer; font-size: 14px; display: inline-block;">🌳 Калуга</span>
                                <span onclick="updateSitemapForCity('orel'); changeCityContent('orel', event);" style="background: #fff; border: 1px solid #000; padding: 5px 10px; cursor: pointer; font-size: 14px; display: inline-block;">🦅 Орёл</span>
                            </div>
                        </div>
                    </div>
                `
            }
        };

        // Contact modal data - will be updated dynamically
        let contactData = {
            phone: {
                title: "📞 Контактный телефон",
                content: null // Will be generated dynamically
            },
            address: {
                title: "📍 Наш адрес",
                content: null // Will be generated dynamically
            },
            schedule: {
                title: "🕐 Режим работы",
                content: `
                    <div style="padding: 20px;">
                        <div style="text-align: center; font-size: 36px; margin-bottom: 20px;">🕐</div>
                        
                        <div style="background: #f4d03f; border: 1px solid #000; padding: 20px; margin-bottom: 20px; text-align: center;">
                            <h3 style="margin-bottom: 15px; font-size: 24px;">⏰ КРУГЛОСУТОЧНО БЕЗ ВЫХОДНЫХ</h3>
                            <p style="font-size: 18px; margin: 0;">Экстренная помощь 24/7</p>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                            <div style="border: 1px solid #000; padding: 15px; background: #fff;">
                                <h4>🏥 Стационар</h4>
                                <p>Пн-Вс: 00:00-24:00</p>
                                <p>Прием без записи</p>
                            </div>
                            <div style="border: 1px solid #000; padding: 15px; background: #fff;">
                                <h4>👨‍⚕️ Консультации</h4>
                                <p>Пн-Пт: 09:00-21:00</p>
                                <p>Сб-Вс: 10:00-18:00</p>
                            </div>
                            <div style="border: 1px solid #000; padding: 15px; background: #fff;">
                                <h4>🚑 Выезд на дом</h4>
                                <p>Круглосуточно</p>
                                <p>Время прибытия: 30-60 мин</p>
                            </div>
                            <div style="border: 1px solid #000; padding: 15px; background: #fff;">
                                <h4>📞 Горячая линия</h4>
                                <p>24/7 без перерывов</p>
                                <p>Анонимные консультации</p>
                            </div>
                        </div>
                        
                        <div style="background: #ff6b6b; color: #fff; border: 1px solid #000; padding: 15px; text-align: center;">
                            <h4 style="margin-bottom: 10px;">🚨 ЭКСТРЕННАЯ ПОМОЩЬ</h4>
                            <p style="margin: 0;">При угрозе жизни - немедленно звоните!</p>
                            <p style="font-size: 20px; font-weight: bold; margin: 10px 0;">+7 (919) 207-14-24</p>
                        </div>
                    </div>
                `
            }
        };

        // Save and restore scroll position
        function saveScrollPosition() {
            scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
        }

        function restoreScrollPosition() {
            window.scrollTo(0, scrollPosition);
        }

        // Mobile menu functions
        function openMobileMenu() {
            document.getElementById('mobileMenuOverlay').style.display = 'block';
            document.getElementById('mobileMenu').style.display = 'block';
            saveScrollPosition();
            document.body.style.top = `-${scrollPosition}px`;
            document.body.classList.add('modal-open');
        }

        function closeMobileMenu() {
            document.getElementById('mobileMenuOverlay').style.display = 'none';
            document.getElementById('mobileMenu').style.display = 'none';
            document.body.classList.remove('modal-open');
            document.body.style.top = '';
            restoreScrollPosition();
        }

        // Modal functions
        function openModal(serviceType) {
            currentService = serviceType;
            const service = serviceData[serviceType];
            
            document.getElementById('modalTitle').textContent = service.title;
            document.getElementById('modalContent').innerHTML = service.content;
            document.getElementById('modalPrice').textContent = service.price;
            document.getElementById('serviceModal').style.display = 'block';
            
            saveScrollPosition();
            document.body.style.top = `-${scrollPosition}px`;
            document.body.classList.add('modal-open');
        }

        function closeModal() {
            document.getElementById('serviceModal').style.display = 'none';
            document.body.classList.remove('modal-open');
            document.body.style.top = '';
            restoreScrollPosition();
        }

        // Order form functions
        function orderService() {
            const service = serviceData[currentService];
            document.getElementById('selectedService').textContent = `${service.title} - ${service.price}`;
            document.getElementById('orderFormModal').style.display = 'block';
            saveScrollPosition();
            document.body.style.top = `-${scrollPosition}px`;
            document.body.classList.add('modal-open');
        }

        function closeOrderForm() {
            document.getElementById('orderFormModal').style.display = 'none';
            document.body.classList.remove('modal-open');
            document.body.style.top = '';
            restoreScrollPosition();
            document.getElementById('orderForm').reset();
        }

        function submitOrder() {
            const name = document.getElementById('clientName').value.trim();
            const phone = document.getElementById('clientPhone').value.trim();
            const problem = document.getElementById('clientProblem').value.trim();
            
            if (!name) {
                alert('Пожалуйста, укажите ваше имя');
                return;
            }
            
            if (!phone) {
                alert('Пожалуйста, укажите номер телефона');
                return;
            }
            
            const service = serviceData[currentService];
            const message = `🔥 НОВАЯ ЗАЯВКА НА УСЛУГУ 🔥

📋 Услуга: ${service.title}
💰 Цена: ${service.price}

👤 Клиент: ${name}
📞 Телефон: ${phone}
${problem ? `📝 Проблема: ${problem}` : ''}

⏰ Время заявки: ${new Date().toLocaleString('ru-RU')}`;
            
            const telegramBot = '7032567471:AAEw9E4mr0UHESMPIiKEiEvDeOxmRsLiOuU';
            const chatId = '1241389797';
            const telegramUrl = `https://api.telegram.org/bot${telegramBot}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(message)}`;
            
            fetch(telegramUrl)
                .then(response => {
                    if (response.ok) {
                        console.log('Telegram message sent successfully');
                    }
                })
                .catch(e => console.log('Telegram error:', e));
            
            alert('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
            closeOrderForm();
            closeModal();
        }

        // Phone formatting
        function setupPhoneFormatting(inputId) {
            const phoneInput = document.getElementById(inputId);
            
            phoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                
                if (!value.startsWith('7')) {
                    value = '7' + value;
                }
                
                if (value.length > 11) {
                    value = value.substring(0, 11);
                }
                
                let formatted = '+7 ';
                if (value.length > 1) {
                    formatted += '(' + value.substring(1, 4);
                    if (value.length > 4) {
                        formatted += ') ' + value.substring(4, 7);
                        if (value.length > 7) {
                            formatted += '-' + value.substring(7, 9);
                            if (value.length > 9) {
                                formatted += '-' + value.substring(9, 11);
                            }
                        }
                    }
                }
                
                e.target.value = formatted;
            });

            phoneInput.addEventListener('keydown', function(e) {
                const cursorPosition = e.target.selectionStart;
                if ((e.key === 'Backspace' || e.key === 'Delete') && cursorPosition <= 3) {
                    e.preventDefault();
                }
            });
        }

        // Contact modal functions
        function openContactModal(type) {
            if (type === 'email') {
                document.getElementById('emailFormModal').style.display = 'block';
                saveScrollPosition();
                document.body.style.top = `-${scrollPosition}px`;
                document.body.classList.add('modal-open');
                setupPhoneFormatting('emailPhone');
                return;
            }
            
            const contact = contactData[type];
            document.getElementById('contactModalTitle').textContent = contact.title;
            document.getElementById('contactModalContent').innerHTML = contact.content;
            document.getElementById('contactModal').style.display = 'block';
            
            saveScrollPosition();
            document.body.style.top = `-${scrollPosition}px`;
            document.body.classList.add('modal-open');
            
            // Настраиваем взаимодействие с картой и автозагрузку
            if (type === 'address') {
                setTimeout(() => {
                    setupMapInteraction();
                    setupMapOutsideClick();
                    // Автозагрузка карты через 1 секунду
                    setTimeout(loadMap, 1000);
                }, 100);
            }
        }

        function closeContactModal() {
            document.getElementById('contactModal').style.display = 'none';
            document.body.classList.remove('modal-open');
            document.body.style.top = '';
            restoreScrollPosition();
        }

        // Email form functions  
        function closeEmailForm() {
            document.getElementById('emailFormModal').style.display = 'none';
            document.body.classList.remove('modal-open');
            document.body.style.top = '';
            restoreScrollPosition();
            document.getElementById('emailForm').reset();
        }

        function submitEmailForm() {
            const name = document.getElementById('emailName').value.trim();
            const phone = document.getElementById('emailPhone').value.trim();
            const subject = document.getElementById('emailSubject').value.trim();
            const message = document.getElementById('emailMessage').value.trim();
            
            if (!name) {
                alert('Пожалуйста, укажите ваше имя');
                return;
            }
            
            if (!phone) {
                alert('Пожалуйста, укажите номер телефона');
                return;
            }
            
            if (!subject) {
                alert('Пожалуйста, укажите тему сообщения');
                return;
            }
            
            if (!message) {
                alert('Пожалуйста, напишите сообщение');
                return;
            }
            
            const telegramMessage = `📧 НОВОЕ СООБЩЕНИЕ С САЙТА 📧

👤 От: ${name}
📞 Телефон: ${phone}
📝 Тема: ${subject}

💬 Сообщение:
${message}

⏰ Время: ${new Date().toLocaleString('ru-RU')}`;
            
            const telegramBot = '7032567471:AAEw9E4mr0UHESMPIiKEiEvDeOxmRsLiOuU';
            const chatId = '1241389797';
            const telegramUrl = `https://api.telegram.org/bot${telegramBot}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(telegramMessage)}`;
            
            fetch(telegramUrl)
                .then(response => {
                    if (response.ok) {
                        console.log('Telegram message sent successfully');
                    }
                })
                .catch(e => console.log('Telegram error:', e));
            
            alert('Сообщение отправлено! Мы ответим вам в ближайшее время.');
            closeEmailForm();
        }



        // Accordion functions
        function toggleAccordion(index) {
            const accordionItems = document.querySelectorAll('.accordion-item');
            const item = accordionItems[index];
            const content = item.querySelector('.accordion-content');
            const toggle = item.querySelector('.accordion-toggle');
            
            // Close all other accordion items
            accordionItems.forEach((otherItem, otherIndex) => {
                if (otherIndex !== index) {
                    const otherContent = otherItem.querySelector('.accordion-content');
                    const otherToggle = otherItem.querySelector('.accordion-toggle');
                    otherContent.classList.remove('active');
                    otherItem.classList.remove('active');
                    otherToggle.textContent = '+';
                }
            });
            
            // Toggle current item
            if (content.classList.contains('active')) {
                content.classList.remove('active');
                item.classList.remove('active');
                toggle.textContent = '+';
            } else {
                content.classList.add('active');
                item.classList.add('active');
                toggle.textContent = '×';
            }
        }

        // SEO accordion functions
        function toggleSeoBlock(header) {
            const ul = header.nextElementSibling;
            const isActive = header.classList.contains('active');
            
            // Close all other SEO blocks
            document.querySelectorAll('.seo-block h4').forEach(h => {
                h.classList.remove('active');
                if (h.nextElementSibling) {
                    h.nextElementSibling.classList.remove('active');
                }
            });
            
            // Toggle current block
            if (!isActive && ul) {
                header.classList.add('active');
                ul.classList.add('active');
            }
        }
        
        function toggleSeoText() {
            const content = document.querySelector('.seo-text-content');
            const toggle = document.querySelector('.seo-text-toggle');
            
            if (content.classList.contains('active')) {
                content.classList.remove('active');
                toggle.textContent = '+';
                toggle.style.transform = 'rotate(0deg)';
            } else {
                content.classList.add('active');
                toggle.textContent = '×';
                toggle.style.transform = 'rotate(45deg)';
            }
        }

        // FAQ accordion functions
        function toggleFaqItem(header) {
            const item = header.parentElement;
            const content = item.querySelector('.faq-content');
            const toggle = header.querySelector('.faq-toggle');
            const isActive = content.style.display === 'block';
            
            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(faqItem => {
                const faqContent = faqItem.querySelector('.faq-content');
                const faqToggle = faqItem.querySelector('.faq-toggle');
                const faqHeader = faqItem.querySelector('.faq-header');
                
                faqContent.style.display = 'none';
                faqToggle.textContent = '+';
                faqToggle.style.transform = 'rotate(0deg)';
                faqHeader.style.background = '#f4d03f';
            });
            
            // Toggle current item
            if (!isActive) {
                content.style.display = 'block';
                toggle.textContent = '×';
                toggle.style.transform = 'rotate(45deg)';
                header.style.background = '#f1c40f';
            }
        }

        // Reviews carousel functions
        let currentReviewSlide = 0;
        const totalReviewSlides = 13;
        let reviewCarouselInterval;

        function moveReviewCarousel(direction) {
            currentReviewSlide += direction;
            if (currentReviewSlide >= totalReviewSlides) currentReviewSlide = 0;
            if (currentReviewSlide < 0) currentReviewSlide = totalReviewSlides - 1;
            updateReviewCarousel();
            resetReviewAutoplay(); // Перезапускаем автопрокрутку при ручном управлении
        }

        function goToReviewSlide(index) {
            currentReviewSlide = index;
            updateReviewCarousel();
            resetReviewAutoplay(); // Перезапускаем автопрокрутку при ручном управлении
        }

        function updateReviewCarousel() {
            const track = document.getElementById('reviewsTrack');
            const dots = document.querySelectorAll('#reviewsNav .carousel-dot');
            
            if (track) {
                track.style.transform = `translateX(-${currentReviewSlide * 100}%)`;
            }
            
            dots.forEach((dot, index) => {
                if (index === currentReviewSlide) {
                    dot.style.background = '#f4d03f';
                    dot.classList.add('active');
                } else {
                    dot.style.background = '#ddd';
                    dot.classList.remove('active');
                }
            });
        }

        function startReviewAutoplay() {
            reviewCarouselInterval = setInterval(() => {
                moveReviewCarousel(1);
            }, 5000); // Переключение каждые 5 секунд
        }

        function stopReviewAutoplay() {
            if (reviewCarouselInterval) {
                clearInterval(reviewCarouselInterval);
                reviewCarouselInterval = null;
            }
        }

        function resetReviewAutoplay() {
            stopReviewAutoplay();
            startReviewAutoplay();
        }

        // Global function assignments (assign early)
        window.toggleFaqItem = toggleFaqItem;
        window.moveReviewCarousel = moveReviewCarousel;
        window.goToReviewSlide = goToReviewSlide;
        window.startReviewAutoplay = startReviewAutoplay;
        window.stopReviewAutoplay = stopReviewAutoplay;
        window.resetReviewAutoplay = resetReviewAutoplay;
        window.openFooterModal = openFooterModal;
        window.closeFooterModal = closeFooterModal;
        window.openMobileMenu = openMobileMenu;
        window.closeMobileMenu = closeMobileMenu;
        window.openModal = openModal;
        window.closeModal = closeModal;
        window.orderService = orderService;
        window.closeOrderForm = closeOrderForm;
        window.submitOrder = submitOrder;
        window.openContactModal = openContactModal;
        window.closeContactModal = closeContactModal;
        window.closeEmailForm = closeEmailForm;
        window.submitEmailForm = submitEmailForm;
        window.toggleAccordion = toggleAccordion;
        window.toggleSeoBlock = toggleSeoBlock;
        window.toggleSeoText = toggleSeoText;
        window.changeCityContent = changeCityContent;
        window.updateContentForCity = updateContentForCity;
        window.updateContactModalData = updateContactModalData;
        window.updateSitemapForCity = updateSitemapForCity;
        window.updateMobileCallButton = updateMobileCallButton;
        window.updateSeoCitiesBlock = updateSeoCitiesBlock;
        window.updateFooterContent = updateFooterContent;
        window.loadMap = loadMap;
        window.onMapLoad = onMapLoad;
        window.enableMapInteraction = enableMapInteraction;
        window.disableMapInteraction = disableMapInteraction;
        window.setupMapInteraction = setupMapInteraction;
        window.setupMapOutsideClick = setupMapOutsideClick;

        // Map loading functions
        function loadMap() {
            const mapFrame = document.getElementById('yandexMap');
            const mapPlaceholder = document.getElementById('mapPlaceholder');
            
            if (mapFrame && mapPlaceholder && !mapFrame.src) {
                // Обновляем плейсхолдер
                mapPlaceholder.innerHTML = `
                    <div style="font-size: 48px; margin-bottom: 15px; animation: spin 1s linear infinite;">⏳</div>
                    <div style="font-size: 18px; font-weight: bold; color: #666; margin-bottom: 10px;">Загрузка карты...</div>
                    <div style="font-size: 14px; color: #999;">Пожалуйста, подождите</div>
                `;
                
                // Загружаем карту
                const dataSrc = mapFrame.getAttribute('data-src');
                if (dataSrc) {
                    mapFrame.src = dataSrc;
                    mapFrame.removeAttribute('data-src');
                }
            }
        }
        
        function onMapLoad() {
            const mapFrame = document.getElementById('yandexMap');
            const mapPlaceholder = document.getElementById('mapPlaceholder');
            const mapOverlay = document.getElementById('mapOverlay');
            
            if (mapFrame && mapPlaceholder) {
                // Показываем карту плавно
                mapFrame.style.opacity = '1';
                
                // Скрываем плейсхолдер
                setTimeout(() => {
                    if (mapPlaceholder) {
                        mapPlaceholder.style.display = 'none';
                    }
                    if (mapOverlay) {
                        mapOverlay.style.display = 'block';
                    }
                }, 500);
            }
        }

        // Map interaction functions
        function enableMapInteraction() {
            const mapFrame = document.getElementById('yandexMap');
            const mapOverlay = document.getElementById('mapOverlay');
            
            if (mapFrame) {
                mapFrame.style.pointerEvents = 'auto';
            }
            if (mapOverlay) {
                mapOverlay.style.display = 'none';
            }
        }
        
        function disableMapInteraction() {
            const mapFrame = document.getElementById('yandexMap');
            const mapOverlay = document.getElementById('mapOverlay');
            
            if (mapFrame) {
                mapFrame.style.pointerEvents = 'none';
            }
            if (mapOverlay) {
                mapOverlay.style.display = 'block';
            }
        }
        
        function setupMapInteraction() {
            const mapContainer = document.getElementById('mapContainer');
            const mapPlaceholder = document.getElementById('mapPlaceholder');
            
            if (!mapContainer) return;
            
            let tapCount = 0;
            let tapTimer = null;
            
            // Загрузка карты при первом клике на плейсхолдер
            if (mapPlaceholder) {
                mapPlaceholder.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    loadMap();
                });
            }
            
            // Обработка кликов/тапов на контейнере карты
            mapContainer.addEventListener('click', function(e) {
                const mapFrame = document.getElementById('yandexMap');
                
                // Если карта не загружена, загружаем её
                if (mapFrame && !mapFrame.src) {
                    loadMap();
                    return;
                }
                
                e.preventDefault();
                e.stopPropagation();
                
                // Проверяем Ctrl+клик
                if (e.ctrlKey || e.metaKey) {
                    enableMapInteraction();
                    return;
                }
                
                // Обработка двойного тапа для мобильных устройств
                tapCount++;
                
                if (tapCount === 1) {
                    tapTimer = setTimeout(() => {
                        tapCount = 0;
                        // Одиночный тап - ничего не делаем
                    }, 300);
                } else if (tapCount === 2) {
                    clearTimeout(tapTimer);
                    tapCount = 0;
                    enableMapInteraction();
                }
            });
            
            // Обработка двойного клика для десктопа
            mapContainer.addEventListener('dblclick', function(e) {
                e.preventDefault();
                e.stopPropagation();
                enableMapInteraction();
            });
        }
        
        // Блокировка карты при клике вне её области
        function setupMapOutsideClick() {
            document.addEventListener('click', function(e) {
                const mapContainer = document.getElementById('mapContainer');
                const contactModal = document.getElementById('contactModal');
                
                // Проверяем, что модальное окно открыто и клик был вне карты
                if (contactModal && contactModal.style.display === 'block' && 
                    mapContainer && !mapContainer.contains(e.target)) {
                    disableMapInteraction();
                }
            });
        }

        // Initialize everything
        document.addEventListener('DOMContentLoaded', function() {
            const initialCityKey = cityData[currentCity] ? currentCity : 'bryansk';
            // Initialize contact modal data for current city
            updateContactModalData(cityData[initialCityKey]);

            // Initialize mobile call button
            updateMobileCallButton(cityData[initialCityKey]);

            // Initialize SEO cities block
            updateSeoCitiesBlock(cityData[initialCityKey]);
            // Setup smooth scrolling
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    const href = this.getAttribute('href');
                    if (href === '#') return;
                    
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });

            // Setup service card handlers
            document.querySelectorAll('.clickable-card').forEach(card => {
                card.addEventListener('click', function() {
                    const serviceType = this.getAttribute('data-service');
                    if (serviceType && serviceData[serviceType]) {
                        openModal(serviceType);
                    }
                });
            });

            // Setup phone formatting
            setupPhoneFormatting('clientPhone');

            // Start reviews carousel autoplay
            startReviewAutoplay();

            // Pause autoplay on hover
            const reviewsCarousel = document.querySelector('.reviews-carousel');
            if (reviewsCarousel) {
                reviewsCarousel.addEventListener('mouseenter', stopReviewAutoplay);
                reviewsCarousel.addEventListener('mouseleave', startReviewAutoplay);
            }

            // Setup modal close on outside click
            window.addEventListener('click', function(event) {
                if (event.target === document.getElementById('serviceModal')) {
                    closeModal();
                }
                if (event.target === document.getElementById('contactModal')) {
                    closeContactModal();
                }
                if (event.target === document.getElementById('orderFormModal')) {
                    closeOrderForm();
                }
                if (event.target === document.getElementById('emailFormModal')) {
                    closeEmailForm();
                }
                if (event.target === document.getElementById('footerModal')) {
                    closeFooterModal();
                }
            });

            // Prevent modal content clicks from closing the modal
            document.querySelectorAll('.modal-content, .order-form-content').forEach(content => {
                content.addEventListener('click', function(e) {
                    e.stopPropagation();
                });
            });
            
            // Setup map interaction
            setupMapInteraction();
            setupMapOutsideClick();
        });
    