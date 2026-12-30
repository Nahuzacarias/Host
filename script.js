// --- LÓGICA RESPONSIVE NUEVA ---
        function toggleSidebar() {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('overlay');
            sidebar.classList.toggle('active');
            const isOpen = sidebar.classList.contains('active');
            overlay.style.display = isOpen ? 'block' : 'none';
            document.body.classList.toggle('sidebar-open', isOpen);
        }

        function closeSidebarOnMobile() {
            if (window.innerWidth <= 900) {
                const sidebar = document.getElementById('sidebar');
                if (sidebar.classList.contains('active')) {
                    toggleSidebar();
                }
            }
        }

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) {
                const sidebar = document.getElementById('sidebar');
                const overlay = document.getElementById('overlay');
                if (sidebar) sidebar.classList.remove('active');
                if (overlay) overlay.style.display = 'none';
                document.body.classList.remove('sidebar-open');
            }
        });

        // --- TU CÓDIGO ORIGINAL (Sin cambios en los datos) ---
        const hotelsData = {
            generalLinks: {
                name: 'Links y contraseñas general',
                subsections: {
                    links: {
                        title: 'Links y contraseñas general',
                        sections: [
                            {
                                name: 'Accesos comunes',
                                data: [
                                    ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                                    ['Web iPPA', '<a href="https://ippa-hoteles.com/" target="_blank">Reservar en iPPA</a>', '-', '-'],
                                    ['Mail Host', '-', 'recepcion@ippa-hoteles.com', 'IPHoteles2025!'],
                                    ['Clover Rudi', '<a href="https://www5.ipg-online.com/vt/login" target="_blank">Clover Rudi</a>', '5930714481424', 'iPPAHoteles2026!'],
                                    ['Cabify Host', '<a href="https://cabify.com/app/auth/login" target="_blank">Cabify Host</a>', 'host@ippa-hoteles.com', 'IPHoteles2026**'],
                                    ['TTlock', '<a href="https://lock2.ttlock.com/" target="_blank">TTlock Web</a>', 'asistente.operaciones@ippa-hoteles.com', 'IPHoteles2030!!'],
                                    ['Trello', '<a href="https://id.atlassian.com/login?application=trello&continue=https%3A%2F%2Ftrello.com%2Fauth%2Fatlassian%2Fcallback%3Fdisplay%3DeyJ2ZXJpZmljYXRpb25TdHJhdGVneSI6InNvZnQifQ%253D%253D&display=eyJ2ZXJpZmljYXRpb25TdHJhdGVneSI6InNvZnQifQ%3D%3D" target="_blank">Login Trello</a>', 'host.filiberto@ippa-hoteles.com', 'IPHoteles2024'],
                                    ['Roomcloud Host', '<a href="https://secure.roomcloud.net/be/owners_area/index.jsp" target="_blank">Login RoomCloud</a>', 'ippahost', 'Holasoyedy2026!'],
                                    ['BookiP', '<a href="https://prd-iph.opti-hospitalitysuite.com/auth/login/login.php" target="_blank">Login BookiP</a>', 'hostippa', 'Noviembre2026!'],
                                    ['Booking', '<a href="https://account.booking.com/sign-in?op_token=EgVvYXV0aCJHChQ2Wjcyb0hPZDM2Tm43emszcGlyaBIJYXV0aG9yaXplGhpodHRwczovL2FkbWluLmJvb2tpbmcuY29tLyoCe31CBGNvZGUqEjCb87nq2-8mOgBCAFjOvJevBg" target="_blank">Login Booking</a>', 'ippahost', 'Soyedypresidente2027!'],
                                    ['Expedia', '<a href="https://www.expediapartnercentral.com/Account/Logon?signedOff=true" target="_blank">Login Expedia</a>', 'host@ippa-hoteles.com', 'Argentina2026!'],
                                    ['Airbnb', '-', 'reservas@ippa-hoteles.com', 'IPHoteles2024']
                                ]
                            },
                            
                        ]
                    },
                    accesosMaestros: {
                        title: 'Accesos Maestros Puertas',
                        sections: [
                            {
                                name: 'Códigos maestros',
                                customRender: 'masterDoorCodes',
                                data: [
                                    ['Propiedad', 'Código'],
                                    ['Hache', '7788#'],
                                    ['Milenia Vidt', '462852#'],
                                    ['Independencia', '9988#'],
                                    ['Milenia Soho', '6677#']
                                ]
                            },
                            {
                                name: 'Milenia Vidt — Se puede hacer código',
                                customRender: 'masterDoorNotes',
                                items: ['802', 'Piso 7', 'Piso 3', 'Piso 1'],
                                note: 'Hab 603 es la única que abre con',
                                noteCode: '0060300#',
                                data: [
                                    ['Detalle'],
                                    ['Milenia Vidt Se puede hacer código: 802, Piso 7, Piso 3, Piso 1. Hab 603 es la única que abre con 0060300#']
                                ]
                            }
                        ]
                    }
                }
            },
            baires: {
                name: 'Baires by iPPA',
                subsections: {
                    
                    links: {
                        title: 'Links y contraseñas',
                        sections: [
                            {
                                name: 'Información General',
                                data: [
                                    ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                                    ['Mail Baires ','-', 'host.baires@ippa-hoteles.com', 'IPHoteles2025!'],
                                    ['Trello', '<a href="https://id.atlassian.com/login?application=trello&continue=https%3A%2F%2Ftrello.com%2Fauth%2Fatlassian%2Fcallback%3Fdisplay%3DeyJ2ZXJpZmljYXRpb25TdHJhdGVneSI6InNvZnQifQ%253D%253D&display=eyJ2ZXJpZmljYXRpb25TdHJhdGVneSI6InNvZnQifQ%3D%3D" target="_blank">Login Trello</a>', 'host.filiberto@ippa-hoteles.com', 'IPHoteles2024'],
                                    ['Roomcloud Host', '<a href="https://secure.roomcloud.net/be/owners_area/index.jsp" target="_blank">Login RoomCloud</a>', 'ippahost', 'Holasoyedy2026!'],
                                ]
                            },
                            {
                                name: "OTA's",
                                data: [
                                    ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                                    ['Despegar', '<a href="https://extranet.despegar.com/extranet-hotels/bkd/hotels/dashboard/6057403" target="_blank">Login Despegar</a>', 'Dana-Croatto', 'Argentina2027!'],
                                ]
                            }
                        ]
                    },
                    bedding: {
                        title: 'Categoría y Bedding',
                        sections: [
                            {
                                name: 'Configuración de Habitaciones',
                                data: [
                                    ['Equipamiento y Bedding', '-', '-', 'Número'],
                                    ['HABS QUE SE HACEN TWIN', '-', '-', 'NINGUNA'],
                                    ['HABS CON SOFÁ CAMA', '-', '-', 'TODAS'],
                                ]
                            }
                        ]
                    },
                    desayunos: {
                        title: 'Desayunos',
                        sections: [
                            {
                                name: 'Convenio de desayunos con panadería “La Argentina”',
                                data: [
                                    ['Detalle', 'Información'],
                                    ['Procedimiento', 'Avisar a la panadería con los datos del huésped el mismo día de los desayunos temprano.'],
                                    ['Horarios', 'La panadería abre a las 7:30. No hay horario específico de cierre de desayuno.'],
                                    ['Opciones', 'También pueden pedir el desayuno para llevar.']
                                ]
                            },
                            {
                                name: 'Menú de Desayuno',
                                data: [
                                    ['Base', 'Café con leche + Vasito de jugo'],
                                    ['1ra opción', 'Tostada con palta y cherry'],
                                    ['2da opción', 'Chipá con jamón y queso'],
                                    ['3ra opción', 'Árabe con jamón y queso'],
                                    ['Nota', 'Si no desea ninguna: CCL + 2 Medialunas + Vasito de jugo']
                                ]
                            }
                        ]
                    },
                    bankData: {
                        title: 'Datos Bancarios',
                        sections: [
                            {
                                name: 'Información de Cuenta',
                                data: [
                                    ['Concepto', 'Detalle'],
                                    ['Razón Social', 'RUDI SA'],
                                    ['Cuit', '30-71448142-4'],
                                    ['CBU', '0070677920000000724717'],
                                    ['Banco', 'Galicia']
                                ]
                            }
                        ]
                    }
                }
            },
            hache: {
                name: 'Hache Palermo by iPPA',
                subsections: {
                    links: {
                        title: 'Links y contraseñas',
                        sections: [
                            {
                                name: 'Información General',
                                data: [
                                    ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                                    ['Link de pago Clover', '<a href="https://www5.ipg-online.com/vt/login" target="_blank">Login Clover</a>', 'Tienda : 5930714481421 / Usuario: Host', 'Argentina2028!'],
                                    ['Mail', '-', 'host.hachepalermo@ippa-hoteles.com', 'Hoteler1a96#'],
                                    ['Hit Connect', '-', 'host@ippa-hoteles.com', 'IPHoteles2026!'],
                                    ['Wifi', 'Piso 1', 'P1', 'Costarica4828'],
                                    ['Wifi', 'Pisos restantes', 'Hache Palermo by iPPA', 'conectate'],
                                ]
                            }
                        ]
                    },
                    bedding: {
                        title: 'Categoría y Bedding',
                        sections: [
                            {
                                name: 'Configuración de Habitaciones',
                                data: [
                                    ['Detalle', 'Información'],
                                    ['Bedding', 'Todas se pueden hacer Twin y king'],
                                    ['Habs con futón', 'Todos los apartamentos superiores (101, 102, 201, 202, 301, 302)'],
                                ]
                            }
                        ]
                    },
                    desayunos: {
                        title: 'Desayunos Nadina',
                        sections: [
                            {
                                name: 'Datos del Proveedor',
                                data: [
                                    ['Detalle', 'Información'],
                                    ['Nombre', 'Nadina Pastelería & Café'],
                                    ['Instagram', '<a href="https://www.instagram.com/nadinapasteleria/" target="_blank">@nadinapasteleria</a>'],
                                    ['Dirección', 'Costa Rica 4824 (Planta Baja del edificio)'],
                                    ['Contacto', 'Jorge (encargado) – 11 6941 000'],
                                    ['Horario', 'Mar a Sáb: 8 a 20hs | Dom: 10 a 20hs | Lun: Cerrado (*buscaremos opción para los lunes)']
                                ]
                            },
                            {
                                name: 'Procedimiento de envío diario',
                                data: [
                                    ['Detalle'],
                                    [`<div style="line-height:1.65; max-width:900px;">
                                        <p style="margin-top:0;">Enviar la planilla de desayunos a Nadina <strong>todos los días salvo domingos</strong> con la lista de huéspedes que desayunan ese día.</p>
                                        <ol style="margin:0.75em 0 0 1.25em; padding:0;">
                                            <li style="margin-bottom:0.75em;">Ingresar al PMS de Hache Palermo y navegar a <strong>Misceláneos → Reportes → Planilla de desayuno</strong>.</li>
                                            <li style="margin-bottom:0.75em;">Descargar el PDF que genera el sistema.</li>
                                            <li style="margin-bottom:0.75em;">Recortar <strong>solo la tabla de huéspedes</strong> (columnas Huésped, Llegada, Salida, Noc y A/C), como se muestra en la referencia.</li>
                                            <li style="margin-bottom:0.75em;">Enviar a la cafetería la parte recortada (Jorge – 11 6941 000).</li>
                                        </ol>
                                        <p style="margin:1em 0 0; padding:10px 12px; background:#fef2f2; border-left:4px solid #dc2626; border-radius:4px; color:#b91c1c; font-weight:600;">
                                            <strong style="color:#991b1b;">⚠ Importante:</strong> la planilla debe mostrar <strong>nombres y apellidos</strong> de las personas a desayunar y la <strong>cantidad</strong> (A/C). <strong>No</strong> debe incluir el número de reserva.
                                        </p>
                                        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:24px; margin-top:24px; align-items:start;">
                                            <div style="text-align:center;">
                                                <p style="margin:0 0 8px; font-weight:600; color:#374151;">Paso 1 — Ubicar la planilla</p>
                                                <img src="Media/desayunos_nadina_reporte.png" alt="Misceláneos, Reportes, Planilla de desayuno" style="width:auto; max-width:100%; height:auto; border-radius:8px; border:1px solid #ddd; box-shadow:0 2px 8px rgba(0,0,0,.06);" loading="lazy" />
                                            </div>
                                            <div style="text-align:center;">
                                                <p style="margin:0 0 8px; font-weight:600; color:#374151;">Paso 2 — Parte a recortar y enviar</p>
                                                <img src="Media/desayunos_nadina_recorte.png" alt="Tabla de huéspedes a enviar a Nadina" style="width:auto; max-width:100%; height:auto; border-radius:8px; border:1px solid #ddd; box-shadow:0 2px 8px rgba(0,0,0,.06);" loading="lazy" />
                                            </div>
                                        </div>
                                    </div>`]
                                ]
                            },
                            {
                                name: 'Menú de Desayuno Continental',
                                data: [
                                    ['Componente', 'Opciones'],
                                    ['Infusión (elegir 1)', 'Café tradicional / Café con leche / Té en hebras'],
                                    ['Comida (elegir 1)', '• Dos medialunas<br>• Dos tostadas medianas con 2 dips a elección (manteca, queso crema, dulce de leche o mermelada)<br>• Fruta de estación con yogurt natural y granola<br>• Masitas rellenas, cuadraditos de lemon pie o brownie<br>• Bowl de huevos revueltos con mini tostada y palta'],
                                    ['Bebida', 'Copón de jugo de naranja'],
                                    ['Nota', 'Cualquier extra puede solicitarse directamente en el local']
                                ]
                            }
                        ]
                    },
                    bankData: {
                        title: 'Datos Bancarios',
                        sections: [
                            {
                                name: 'Información de Cuenta',
                                data: [
                                    ['Concepto', 'Detalle'],
                                    ['Razón Social', 'Rudi SA'],
                                    ['Cuit', '30-71448142-4'],
                                    ['CBU', '0070677920000002492951'],
                                    ['Banco', 'Galicia']
                                ]
                            }
                        ]
                    }
                }
            },
            aldeaAndina: {
                name: 'Aldea Andina by iPPA',
                subsections: {
                    
                    informacionGeneral: {
                        title: 'Información general',
                        sections: [
                            {
                                name: '1. Entorno y segmentos de huéspedes',
                                data: [
                                    ['Contenido'],
                                    [`<div style="line-height:1.65; max-width:900px;">
<p><strong>Ubicación:</strong> Aprox. 2 km del Centro Cívico, en la ladera del Cerro Otto (Av. de los Pioneros, 2.ª arteria principal).</p>
<p><strong>Segmento VENTA:</strong></p>
<ul style="margin:0.35em 0 0.5em 1.25em;">
<li><strong>Julio / Agosto:</strong> Familias + ski.</li>
<li><strong>Enero:</strong> Playa, trekking y actividades de verano.</li>
</ul>
<p><strong>Segmento SOCIOS (tiempo compartido — RHS / RCI):</strong></p>
<ul style="margin:0.35em 0 0 1.25em;">
<li>Perfil habitual: personas mayores que valoran la cercanía al centro y el estado del inmueble.</li>
<li>Orientación a tiempo compartido: remises, restaurante y excursiones.</li>
<li>Si un socio desea hablar o necesita asistencia específica, derivar al teléfono de <strong>Experiencia</strong> (tiempo compartido).</li>
</ul>
</div>`]
                                ]
                            },
                            {
                                name: '2. Ubicación y entorno',
                                data: [
                                    ['Contenido'],
                                    [`<div style="line-height:1.65; max-width:900px;">
<p><strong>Dirección:</strong> Av. de los Pioneros Km 2, San Carlos de Bariloche, Río Negro.</p>
<p><strong>Entorno:</strong> Predio de 2 hectáreas de bosque nativo en las faldas del Cerro Otto.</p>
<p><strong>Proximidad:</strong></p>
<ul style="margin:0.35em 0 0 1.25em;">
<li>A 18 cuadras (aprox. 2 km) del Centro Cívico.</li>
<li>A 15 km del Centro de Ski Cerro Catedral.</li>
<li>A 18 km del Aeropuerto Internacional de Bariloche.</li>
</ul>
</div>`]
                                ]
                            },
                            {
                                name: '3. Acceso, transporte y estacionamiento',
                                data: [
                                    ['Contenido'],
                                    [`<div style="line-height:1.65; max-width:900px;">
<p><strong>Cómo llegar:</strong> Remis, auto rentado o vehículo propio. Al indicar el acceso, informar siempre qué estacionamiento debe utilizar el huésped.</p>
<p><strong>Ingreso al predio:</strong></p>
<ul style="margin:0.35em 0 0.5em 1.25em;">
<li><strong>Módulo Abedules:</strong> ingresar por Av. de los Pioneros.</li>
<li><strong>Resto de edificios:</strong> ingresar por el acceso alternativo (no Pioneros).</li>
</ul>
<p><strong>Colectivos:</strong> Líneas <strong>50</strong> y <strong>51</strong> al centro · Línea <strong>52</strong> al Cerro Catedral. Recomendar la app <strong>Mi Bus Bariloche</strong>.</p>
<p><strong>Estacionamiento:</strong> Gratuito dentro del predio (un auto por unidad; Abedules tiene estacionamiento exclusivo). Extras y visitas: estacionamiento de visita. Informar patente en el check-in.</p>
</div>`]
                                ]
                            },
                            {
                                name: '4. Bariloche: información y clima',
                                data: [
                                    ['Contenido'],
                                    [`<div style="line-height:1.65; max-width:900px;">
<p><strong>Turismo:</strong> <a href="https://barilocheturismo.gob.ar/" target="_blank">barilocheturismo.gob.ar</a></p>
<p><strong>Clima:</strong> <a href="https://www.rionegro.com.ar/clima-hoy/bariloche/" target="_blank">Clima en Bariloche (Río Negro)</a></p>
<p>Las alertas climáticas puntuales serán comunicadas por el equipo operativo.</p>
</div>`]
                                ]
                            },
                            {
                                name: '5. Horarios clave',
                                data: [
                                    ['Contenido'],
                                    [`<div style="line-height:1.65; max-width:900px;">
<ul style="margin:0; padding-left:1.25em;">
<li><strong>Check-in:</strong> 16:00 hs.</li>
<li><strong>Check-out:</strong> 10:00 hs. (Late Check Out sujeto a disponibilidad, con cargo adicional).</li>
<li><strong>Desayuno:</strong> Buffet de 08:00 a 10:30 hs (o hasta las 11:00 hs según temporada). Extras con costo; ver linktree del hotel.</li>
<li><strong>Restaurante El Bodegón del Lago:</strong> Abierto de 08:00 a 23:30 hs (puede variar según temporada).</li>
</ul>
</div>`]
                                ]
                            },
                            {
                                name: '6. Servicios e instalaciones',
                                data: [
                                    ['Contenido'],
                                    [`<div style="line-height:1.65; max-width:900px;">
<p><strong>Conectividad:</strong> Wi-Fi gratuito en áreas comunes y unidades. Usuario <strong>Andina</strong> / Acceso <strong>Aldea2021</strong>. Pueden producirse microinterrupciones por viento (ver textos de contención).</p>
<p><strong>Alojamiento:</strong> 34 unidades entre habitaciones de hotel y departamentos equipados (algunos con cocina e hidromasaje).</p>
<p><strong>Acceso a habitaciones:</strong> Por código (TTHoteles).</p>
<p><strong>Desayuno:</strong> Buffet; extras con costo (linktree). No está alcanzado por descuentos. Las promociones de alojamiento nunca incluyen desayuno.</p>
<p><strong>Restaurante — El Bodegón del Lago:</strong> Cocina casera con vistas al Lago Nahuel Huapi. <a href="https://www.elbodegondellago.com.ar" target="_blank">www.elbodegondellago.com.ar</a></p>
<p><strong>Spa:</strong> Pileta climatizada interior/exterior (todo en una), sauna, jacuzzi y duchas. Personal permanente; horario de atención <strong>11:00 a 22:00 hs</strong>. Doble acceso al sector.</p>
<ul style="margin:0.35em 0 0.5em 1.25em;">
<li>Derivar al Spa consultas de disponibilidad y precios de masajes y servicios especiales.</li>
<li>Sauna y servicios especiales tienen costo adicional.</li>
<li>1 toallón por persona por estadía; recambio $1000. Si contrata masaje, incluye 20 min de sauna.</li>
<li>Masajes, quiropraxia y reflexología (consultar en Spa).</li>
</ul>
<p><strong>Excursiones y autos:</strong> Consultar linktree del hotel (incluir <strong>Grupo Visión</strong> para excursiones y <strong>Hertz</strong> para alquiler de autos).</p>
<p><strong>Sala de juegos:</strong> Juegos de mesa, metegol, raquetas y pelotas de tenis y ping pong.</p>
<p><strong>Quincho:</strong> Mediodía y noche, con costo adicional (bonificado). Reservar en recepción. La vajilla debe quedar limpia al desocupar; de lo contrario se cargará el lavado (11 USD TCV — oficial).</p>
<p><strong>Fogón:</strong> Mediodía y noche, sin costo adicional. Reservar en recepción.</p>
</div>`]
                                ]
                            },
                            {
                                name: '7. Acceso a habitaciones',
                                data: [
                                    ['Contenido'],
                                    [`<div style="line-height:1.65; max-width:900px;">
<p>Las unidades se abren con <strong>código</strong> mediante la app <strong>TTHoteles</strong> (ver Links y contraseñas).</p>
</div>`]
                                ]
                            },
                            
                            {
                                name: '8. Comercios de cercanía',
                                data: [
                                    ['Contenido'],
                                    [`<div style="line-height:1.65; max-width:900px;">
<p>Guía de comercios cercanos <a href="Guia_Aldea_Andina_Bariloche_servicios_gastronomia.docx" download>aquí</a>.</p>
</div>`]
                                ]
                            },
                            {
                                name: '9. Datos técnicos y normativas',
                                data: [
                                    ['Contenido'],
                                    [`<div style="line-height:1.65; max-width:900px;">
<p><strong>Mascotas:</strong> No se admiten.</p>
<p><strong>Limpieza:</strong> Lunes a sábado de 9:00 a 16:00 hs. Domingos sin housekeeping.</p>
<p><strong>Invitados:</strong> No permitido el ingreso de personas no alojadas a unidades ni espacios comunes sin autorización de Administración.</p>
<p><strong>Sostenibilidad:</strong> Programa de compromiso ambiental dentro del Parque Nacional Nahuel Huapi.</p>
</div>`]
                                ]
                            },
                            {
                                name: '10. Quejas habituales y textos de contención',
                                data: [
                                    ['Tema', 'Texto sugerido'],
                                    ['Televisión (24", cable)', `<div style="line-height:1.55; max-width:900px; font-size:0.95em;"><p><strong>Motivo:</strong> TVs de 24 pulgadas y calidad del cable.</p><p>Lamentablemente, por el momento las habitaciones cuentan con este equipamiento y estándar de servicio de televisión de forma fija. Comprendemos perfectamente su descargo y lamentamos que este aspecto no sea de su total agrado ni cumpla con sus expectativas de entretenimiento durante su estadía.</p><p>Tomamos nota de sus comentarios respecto al tamaño de las pantallas y la señal, ya que la opinión de quienes nos eligen siempre es recibida para conocer la experiencia en nuestras instalaciones.</p><p>Agradecemos su comprensión y quedamos a su entera disposición para cualquier otra necesidad que pueda surgir durante el resto de su alojamiento.</p></div>`],
                                    ['Wi-Fi (viento)', `<div style="line-height:1.55; max-width:900px; font-size:0.95em;"><p><strong>Motivo:</strong> Microinterrupciones por ráfagas de viento.</p><p>Lamentablemente, las condiciones climáticas actuales y las fuertes ráfagas de viento en la zona generan microinterrupciones temporales en la estabilidad de la señal. Comprendemos perfectamente el malestar que esto ocasiona y lamentamos los inconvenientes que pueda causar en su conectividad durante este lapso.</p><p>Este tipo de fluctuaciones disminuye de forma natural a medida que el clima se estabiliza. Mientras tanto, seguimos atentos al comportamiento de la red para asegurar que el servicio se restablezca por completo en cuanto el factor climático lo permita.</p><p>Agradecemos enormemente su paciencia y comprensión ante esta situación ajena a nuestra operación, y quedamos a su entera disposición para lo que necesite.</p></div>`],
                                    
                                ]
                            },
                            
                            
                            {
                                name: '11. Preguntas frecuentes',
                                data: [
                                    ['Pregunta', 'Respuesta'],
                                    ['¿Qué es el pase del día?', 'Modalidad para disfrutar del Spa & Wellness (pileta climatizada in-out y jacuzzi). Horario Spa: 11:00 a 22:00 hs. Consultas: +54 9 2944 133356.'],
                                    ['¿Se pueden realizar pagos en cuotas?', 'Sí: opción de 3 cuotas sin interés los miércoles y sábados cuando aplica la promo. Requisito mínimo: 3 noches de estadía. Enviar link de pago configurado en 3 cuotas.'],
                                    ['¿Cuál es el horario de late check out?', 'Los late check out sin cargo se pueden autorizar hasta las 12:00, sujeto a disponibilidad; en casos excepcionales se puede autorizar más tarde.'],
                                    ['¿Cómo registro el vehículo del huésped?', 'Registrar la patente en la reserva: existe un campo "Vehículo" en el detalle del huésped. Importante para control de estacionamiento.'],
                                    ['¿Cuál es el horario del Spa?', 'El Spa atiende de 11:00 a 22:00 hs; ofrece pileta climatizada, sauna y jacuzzi. Para precios y masajes comunicarse al +54 9 2944 133356.'],
                                    ['¿Cuál es el costo del desayuno adicional?', 'El desayuno está disponible con opción de extras a costo; consultar el linktree del hotel o preguntar en recepción para precios actualizados.'],
                                    ['¿Pueden ingresar invitados a las unidades?', 'No se permite el ingreso de personas no alojadas a unidades ni espacios comunes sin autorización de Administración.'],
                                    ['¿Cuáles son los horarios de limpieza?', 'Housekeeping: lunes a sábado de 09:00 a 16:00 hs. Domingos no hay servicio de limpieza.'],
                                    ['¿Cómo reservo la cancha de tenis?', 'Reservas a través de Venice; la cancha tiene un costo informado en recepción.'],
                                    ['Guardan equipaje en la recepción?', 'Se puede guardar equipaje en el complejo, aunque tener en cuenta que hay un horario limitado mientras tengan personal.'],
                                ]
                            }
                        ]
                    }, 
                    links: {
                        title: 'Links y contraseñas',
                        sections: [
                            {
                                name: 'Accesos y plataformas',
                                data: [
                                    ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                                    ['Wi-Fi', '-', 'Andina', 'Aldea2021'],
                                    ['Mail Aldea Andina', '-', 'host.aldeaandina@ippa-hoteles.com', 'Ippa0405!'],
                                    ['Payway', '-', 'Host@ippa-hoteles.com', 'Ippahoteles2027!!'],
                                    ['TTHoteles', '<a href="https://play.google.com/store/apps/details?id=com.sciener.hotela" target="_blank">Descargar app (Android)</a> · <a href="https://apps.apple.com/app/tthotel/id1440266680" target="_blank">Descargar app (iOS)</a>', 'asistente.operaciones@ippa-hoteles.com', 'IPHoteles2030!!'],
                                    ['PMS Venice', '<a href="https://s1.venicepms.com/ala551/admin/login" target="_blank">Login Venice PMS</a>', '-', '-'],
                                    ['El Bodegón del Lago', '<a href="https://www.elbodegondellago.com.ar" target="_blank">Sitio del restaurante</a>', '-', '-'],
                                    ['Turismo Bariloche', '<a href="https://barilocheturismo.gob.ar/" target="_blank">barilocheturismo.gob.ar</a>', '-', '-'],
                                    ['Clima Bariloche', '<a href="https://www.rionegro.com.ar/clima-hoy/bariloche/" target="_blank">Clima (Río Negro)</a>', '-', '-'],
                                    ['Info al huésped (web hotel)', '<a href="https://www.aldeaandinahotel.com/informacion-al-huesped/" target="_blank">Información al huésped</a>', '-', '-'],
                                    ['Farmacias de turno', '<a href="https://www.barilochense.com/servicios/farmacias" target="_blank">Información al huésped</a>', '-', '-']
                                ]
                            },
                            {
                                name: 'Linktree (referencias)',
                                data: [
                                    ['Ítem', 'Nota'],
                                    ['Desayuno extras', 'Consultar linktree del hotel'],
                                    ['Excursiones', 'Agregar / consultar Grupo Visión en linktree'],
                                    ['Alquiler de autos', 'Agregar / consultar Hertz en linktree']
                                ]
                            }
                        ]
                    },
                    bedding: {
                        title: 'Categoría y Bedding',
                        sections: [
                            {
                                name: 'Distribución de departamentos',
                                data: [
                                    ['Edificio Abedules (dtos 4/5 pax)', 'Edificio Cipresales (dtos 6/7 pax)'],
                                    ['725 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', '301 (1 dormitorio con cama matrimonial y baño, 1 dormitorio con dos camas de 1 plaza, otro baño, cocina y en el living dos sofa cama con una cama marinera)'],
                                    ['726 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', '302 (1 dormitorio con cama matrimonial y baño, 1 dormitorio con dos camas de 1 plaza, otro baño, cocina y en el living dos sofa cama con una cama marinera)'],
                                    ['727 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', '303 (1 dormitorio con cama matrimonial y baño, 1 dormitorio con dos camas de 1 plaza, otro baño, cocina y en el living dos sofa cama con una cama marinera)'],
                                    ['728 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', '304 (1 dormitorio con cama matrimonial y baño, 1 dormitorio con dos camas de 1 plaza, otro baño, cocina y en el living dos sofa cama con una cama marinera)'],
                                    ['729 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', '305 (1 dormitorio con cama matrimonial y baño, 1 dormitorio con dos camas de 1 plaza, otro baño, cocina y en el living dos sofa cama con una cama marinera)'],
                                    ['730 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', '306 (1 dormitorio con cama matrimonial y baño, 1 dormitorio con dos camas de 1 plaza, otro baño, cocina y en el living dos sofa cama con una cama marinera)'],
                                    ['731 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', ''],
                                    ['732 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', ''],
                                    ['733 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', ''],
                                    ['734 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', ''],
                                    ['735 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', ''],
                                    ['736 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', ''],
                                    ['Edificio Arrayanes (dtos 4/5 pax y 6/7 pax)', 'Edificio Sorbus (dtos 6/7 pax)'],
                                    ['101 (1 dormitorio con cama matrimonial, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', '111 (1 dormitorio con cama matrimonial, 1 baño, cocina y en el living dos sofa cama con una cama marinera)'],
                                    ['102 (1 dormitorio, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', '111 BIS (1 dormitorio con cama matrimonial, 1 baño)'],
                                    ['103 (1 dormitorio con cama matrimonial, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', '112 (1 dormitorio con cama matrimonial, 1 baño, cocina y en el living dos sofa cama con una cama marinera)'],
                                    ['104 (1 dormitorio con cama matrimonial, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', '112 BIS (1 dormitorio con cama matrimonial, 1 baño)'],
                                    ['105 (1 dormitorio con cama matrimonial, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', '114 (1 dormitorio con cama matrimonial, 1 baño, cocina y en el living dos sofa cama con una cama marinera)'],
                                    ['106 (2 dormitorios con cama matrimonial, 1 baño, cocina y living con dos sofa cama con una cama marinera)', '114 BIS (1 dormitorio con cama matrimonial, 1 baño)'],
                                    ['107 (1 dormitorio con cama matrimonial, 1 dormitorio con dos camas de 1 plaza, cocina y living con dos sofa cama con una cama marinera)', '115 (1 dormitorio con cama matrimonial, 1 baño, cocina y en el living dos sofa cama con una cama marinera)'],
                                    ['108 (1 dormitorio con cama matrimonial, 1 baño, cocina y en el living dos sofa cama con una cama marinera)', '115 BIS (1 dormitorio con cama matrimonial, 1 baño)']
                                ]
                            }
                        ]
                    },
                    bankData: {
                        title: 'Datos Bancarios',
                        sections: [
                            {
                                name: 'Información de Cuenta',
                                data: [
                                    ['Concepto', 'Detalle'],
                                    ['Razon social', 'TRESBES SA'],
                                    ['Cuit', '30-71155821-3'],
                                    ['Cuenta Corriente en Pesos N°', '0002102-9 142-1'],
                                    ['CBU', ' 0070142220000002102913'],
                                    ['Alias', 'ideal.nudo.anana']
                                ]
                            }
                        ]
                    },
                    mapaComplejo: {
                        title: 'Mapa del complejo',
                        sections: [
                            {
                                name: 'Plano del predio',
                                data: [
                                    ['Vista'],
                                    ['<div style="text-align:center; padding:12px 0;"><img src="Media/Mapa_AldeaAndina.jpg" alt="Mapa del complejo Aldea Andina by iPPA" style="max-width:100%; max-height:85vh; width:auto; height:auto; border-radius:8px; border:1px solid #ddd; box-shadow:0 2px 8px rgba(0,0,0,.08);" loading="lazy" /></div>']
                                ]
                            }
                        ]
                    }, 
                   
                    codigosAlarma: {
                        title: 'Alarma y códigos',
                        sections: [
                            {
                                name: 'Códigos por departamento',
                                customRender: 'alarmaCodes',
                                codes: [
                                    ['725', '2245'], ['726', '9977'], ['729', '4445'], ['730', '5567'],
                                    ['733', '6678'], ['734', '7789'], ['727', '7688'], ['728', '5512'],
                                    ['731', '0071'], ['732', '6631'], ['735', '8861'], ['736', '6431'],
                                    ['101', '5893'], ['102', '6547'], ['103', '6358'], ['104', '5896'],
                                    ['105', '4787'], ['106', '6523'], ['107', '5879'], ['108', '8879'],
                                    ['301', '5557'], ['302', '6655'], ['303', '9876'], ['304', '5588'],
                                    ['305', '1401'], ['306', '6987'], ['111', '7688'], ['111BIS', '5512'],
                                    ['112', '0071'], ['112 BIS', '6631'], ['114', '8861'], ['114 BIS', '6431'],
                                    ['115', '3523'], ['115 BIS', '1204']
                                ]
                            },
                            {
                                name: 'Panel de alarma (Paradox)',
                                data: [
                                    ['Vista'],
                                    ['<div style="text-align:center; padding:12px 0;"><img src="Media/Alarma_AldeaAndina.jpg" alt="Panel de alarma Aldea Andina" style="max-width:100%; max-height:70vh; width:auto; height:auto; border-radius:8px; border:1px solid #ddd; box-shadow:0 2px 8px rgba(0,0,0,.08);" loading="lazy" /><p style="margin-top:12px; color:#8896ae; font-size:13px; line-height:1.5;">Ingrese el código del departamento para activar o desactivar la alarma. Si no posee código, solicitarlo en recepción.</p></div>']
                                ]
                            }
                        ]
                    }
                }
            },
            procedimientos: {
    name: 'Procedimientos Administrativos',
    subsections: {
        cobroClover: {
            title: 'Instrucciones: Cobro con Clover',
            sections: [
                {
                    name: 'Modificación en el Procedimiento de Facturación',
                    data: [
                        ['Detalle del Procedimiento'],
                        ['Por razones administrativas vinculadas al control y seguimiento de los pagos realizados a través del Link de Clover y su posterior acreditación, hemos implementado una modificación en el procedimiento de facturación y aplicación de estos cobros en el sistema.'],
                        ['<div style="text-align:center; padding: 20px;"><img src="Media/clover.jpg" alt="Instructivo Clover" style="max-width:100%; border-radius:8px; border: 1px solid #ddd;"></div>'],
                        ['<strong>1. Imputación de Tarjetas:</strong> Los pagos efectuados mediante el Link de Clover deberán imputarse utilizando la misma tarjeta de crédito/débito que haya utilizado el huésped (Ej: Si abonó con Visa, la factura se emite como Visa).'],
                        ['<strong>2. Origen de Información:</strong> La información se obtiene de los mails automáticos que llegan a la casilla de cada hotel cuando el huésped utiliza el link.'],
                        ['<strong>3. Contacto al Huésped:</strong> Una vez aplicado el pago, contactar al huésped con la plantilla "Contacto – Pago aprobado", adjuntando la factura.'],
                        ['<strong>4. Responsabilidad por Turno:</strong> Cada turno es responsable de imputar los cobros recibidos durante su horario. Nadie debe retirarse sin haber aplicado todos los pagos.']
                    ]
                }
            ]
        },
        facturacionAA: {
            title: 'Procedimiento de facturación AA',
            sections: [
                {
                    name: 'Procedimiento Cobranza Aldea Andina',
                    data: [
                        ['Detalle'],
                        [`<div style="line-height:1.65; max-width:900px;">
                            <p><strong>Procedimiento Cobranza Aldea Andina:</strong></p>
                            <ul style="margin:0.5em 0 0 1.25em;">
                                <li>Antes de cobrar una tarifa se tienen que adelantar las noches: “adelantar noches &gt; Adelantar todas”. Esto hace que se carguen todos los pagos por adelantado y se pueda saber exactamente cuánto hay que cobrar (ver Imagen 1 y 2).</li>
                                <li><strong>IMPORTANTE:</strong> luego de esto, automáticamente se guarde la reserva.</li>
                                <li>Luego tendrán en la cuenta el monto total a cobrar (ver Imagen 3).</li>
                                <li>Al cobrar exactamente el importe, ir a “facturar”; en ese caso hay que ingresar el método de pago y automáticamente les ingresa el importe total (ver Imagen 4).</li>
                                <li>Luego se selecciona el tipo de factura a emitir (ver Imagen 5).</li>
                            </ul>
                            <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(340px,1fr)); gap:20px; margin-top:20px; align-items:start; max-width:1200px; margin-left:auto; margin-right:auto;">
                                <div style="text-align:center;">
                                    <img src="Media/image1.png" alt="Imagen 1 procedimiento" style="width:auto; max-width:100%; height:auto; border-radius:8px; border:1px solid #ddd;" />
                                    <p style="margin:8px 0 0;font-size:0.95rem;color:#4b5563;">Imagen 1</p>
                                </div>
                                <div style="text-align:center;">
                                    <img src="Media/image2.png" alt="Imagen 2 procedimiento" style="width:auto; max-width:100%; height:auto; border-radius:8px; border:1px solid #ddd;" />
                                    <p style="margin:8px 0 0;font-size:0.95rem;color:#4b5563;">Imagen 2</p>
                                </div>
                                <div style="text-align:center;">
                                    <img src="Media/image3.png" alt="Imagen 3 procedimiento" style="width:auto; max-width:100%; height:auto; border-radius:8px; border:1px solid #ddd;" />
                                    <p style="margin:8px 0 0;font-size:0.95rem;color:#4b5563;">Imagen 3</p>
                                </div>
                                <div style="text-align:center;">
                                    <img src="Media/image4.png" alt="Imagen 4 procedimiento" style="width:auto; max-width:100%; height:auto; border-radius:8px; border:1px solid #ddd;" />
                                    <p style="margin:8px 0 0;font-size:0.95rem;color:#4b5563;">Imagen 4</p>
                                </div>
                                <div style="text-align:center;">
                                    <img src="Media/image5.png" alt="Imagen 5 procedimiento" style="width:auto; max-width:100%; height:auto; border-radius:8px; border:1px solid #ddd;" />
                                    <p style="margin:8px 0 0;font-size:0.95rem;color:#4b5563;">Imagen 5</p>
                                </div>
                            </div>
                        </div>`]
                    ]
                }
            ]
        },
        atajosWeSpeak: {
            title: 'Atajos We Speak',
            sections: [
                {
                    name: 'Plantillas We Speak',
                    data: [
                        ['Atajo', 'Descripción'],
                        ['/Reservas', 'Derivar a reservas'],
                        ['/Soho / Baires / Filiberto / Vidt / Hache / Aldea Andina / Independencia', 'Apertura de pre check in'],
                        ['/General', 'Apertura de pre check in para edificios de iPPA Inglés'],
                        ['/Envío de accesos', 'Cuando hay que enviarle accesos y necesitamos su respuesta'],
                        ['/Envío de accesos', 'Cuando hay que enviarle accesos y necesitamos su respuesta INGLÉS'],
                        ['/Día out Baires', 'Plantilla de Check out en Baires'],
                        ['/Día Out Filiberto', 'Plantilla de Check out en Filiberto'],
                        ['/Día Out General', 'Plantilla de check out en los demás iPPAS'],
                        ['/Pre check out', 'Plantilla de pre check out, todos los iPPA, menos Filiberto'],
                        ['/Desayuno Soho', 'Plantillas de reservas con desayunos'],
                        ['/Desayuno Vidt', 'Plantillas de reservas con desayunos'],
                        ['/Desayuno Hache', 'Plantillas de reservas con desayunos']
                    ]
                }
            ]
        },
        reporteHSK: {
            title: 'Reporte HSK',
            sections: [
                {
                    name: 'Procedimiento para generar el reporte de Housekeeping',
                    data: [
                        ['Detalle del Procedimiento'],
                        ['Para generar el reporte de Housekeeping, dirigirse a <strong>Asignación de tareas &gt; Nuevo</strong> (ver Imagen 1).'],
                        ['<div style="text-align:center; padding: 12px 0;"><img src="Media/hsk_reporte_1.png" alt="Imagen 1 - Asignación de tareas" style="max-width:100%; border-radius:8px; border: 1px solid #ddd;"><p style="margin:8px 0 0;font-size:0.95rem;color:#4b5563;">Imagen 1</p></div>'],
                        ['En el campo <strong>Tareas</strong>, seleccionar las opciones “Check Out” y “Repaso”. Esto permitirá que el reporte muestre las habitaciones con salida programada (Check Out) y las que se encuentren vacías (Repaso).'],
                        ['En el campo <strong>Mucamas</strong>, seleccionar el personal de HSK que trabaja ese día. Esto permite distribuir y asignar los apartamentos a limpiar entre el personal disponible.'],
                        ['En el campo <strong>Estado de limpieza</strong>, seleccionar las opciones “Sucia”, “Limpia” y “Retocar”. Esto filtrará los apartamentos que, además de tener Check Out, se encuentren en alguno de esos estados.'],
                        ['Una vez configuradas todas las opciones, hacer clic en <strong>“Crear Plantilla”</strong>.'],
                        ['En caso de contar con varias mucamas, tildar los apartamentos correspondientes a cada una y luego ir a <strong>Opciones &gt; Reporte</strong>. Finalmente, hacer clic en <strong>Guardar</strong>.'],
                        ['<div style="text-align:center; padding: 12px 0;"><img src="Media/hsk_reporte_2.png" alt="Imagen 2 - Opciones Reporte" style="max-width:100%; border-radius:8px; border: 1px solid #ddd;"><p style="margin:8px 0 0;font-size:0.95rem;color:#4b5563;">Imagen 2</p></div>'],
                        ['En el reporte se visualiza el apartamento y el tipo de limpieza requerida: si indica “Limpieza de Check Out”, significa que el apartamento tiene salida; si indica “Limpieza”, el apartamento se encuentra vacío. En la columna <strong>Situación</strong>: “Recambio” indica que el apartamento tiene salida e ingreso el mismo día.'],
                        ['“Sale” indica que el apartamento tiene salida sin ingreso posterior.'],
                        ['<div style="text-align:center; padding: 12px 0;"><img src="Media/hsk_reporte_3.png" alt="Imagen 3 - Ejemplo de reporte" style="max-width:100%; border-radius:8px; border: 1px solid #ddd;"><p style="margin:8px 0 0;font-size:0.95rem;color:#4b5563;">Imagen 3</p></div>'],
                        ['<strong>¡IMPORTANTE!</strong> Todas las reservas deben tener cargado el bedding, ya que es un requisito indispensable para que el reporte indique correctamente cómo debe realizar la limpieza el personal de Housekeeping.']
                    ]
                }
            ]
        }
    }
},
checklist: {
    name: 'CheckLists',
    subsections: {
        tm: {
    title: 'CheckList Turno Mañana',
    sections: [{
        name: 'Instrucciones Detalladas',
        data: [
            ['Acciones a realizar:'],
            ['• Repasar y actualizar Trello junto con TN.'],
            ['• Abrir Caja en Venice.'],
            ['• Revisar llegadas del día y repasar asignación según requerimientos especiales.'],
            ['• Enviar Reporte de habitaciones para Hskp.'],
            ['• <strong>Contactar a los ingresos del día con la plantilla correspondiente:</strong><br>' +
             '&nbsp;&nbsp;- "Mensaje Bienvenida" para los ingresos con todo completo<br>' +
             '&nbsp;&nbsp;- "Bienvenida WCI pendiente" para los que pagaron, pero no hicieron el WCI<br>' +
             '&nbsp;&nbsp;- "Bienvenida Pago Pendiente" para los que hicieron el WCI pero no pagaron<br>' +
             '&nbsp;&nbsp;- "Bienvenida WCI y Pago Pendiente" para los que aún no completaron ninguno'],
            ['• Contactar a los Check Out del día con la plantilla "Dia de Check Out".'],
            ['• Contactar a los huéspedes que hayan hecho Check In el día anterior y se queden más de 1 día con la plantilla "Contacto 1er Noche".'],
            ['• Contactar a los huéspedes que les corresponda limpieza con la plantilla "Contacto InHouse – LongStay".'],
            ['• <strong>Enviar desayunos del día:</strong><br>' +
             '&nbsp;&nbsp;- Nadina<br>' +
             '&nbsp;&nbsp;- La Argentina<br>' +
             '&nbsp;&nbsp;- Café Registrado<br>' +
             '&nbsp;&nbsp;- Bari'],
            ['• Informar en grupos de Operaciones del hotel que corresponda cada salida, situación o pedido de huéspedes InHouse para que HSKP o Hotel Manager actúen.'],
            ['• Una vez definida y firme la asignación, preparar códigos de acceso a dptos. en TTLOCK y HIPCAM, si hubiera que hacerlos.'],
            ['• Cerca de las 11 AM verificar tipo de cambio según BNA y actualizar si correspondiese.'],
            ['• Realizar seguimiento de Check Outs pendientes luego de las 11 Hrs y verificar que se hayan realizado todos los Check Out en sistema.'],
            ['• A medida que las habitaciones se pasan a Limpio, contactar ingresos con la plantilla "Envío de Accesos" y realizar Check In en sistema a todas las reservas a las que se envían códigos.'],
            ['• <strong>Cierre:</strong> Verificar que todos los mails hayan sido realizados o respondidos (bandeja de entrada vacía), dejar Trello actualizado y realizar cierre de caja en Venice en los hoteles que corresponda.']
        ]
    }],
    footer: `
        <a href="Media/CheckTM.docx" class="download-btn" download="CheckTM.docx">
            <svg class="download-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            Descargar Checklist Turno Mañana
        </a>
    `
},
        tt: {
    title: 'CheckList Turno Tarde',
    sections: [{
        name: 'Instrucciones Detalladas',
        data: [
            ['Acciones a realizar:'],
            ['• Repasar y actualizar Trello junto con Host TM.'],
            ['• Abrir Caja en Venice.'],
            ['• Verificar disponibilidad del día: ingresos por llegar y Late Check Out pendientes.'],
            ['• Chequear con Hskp apartamentos con ingreso pendiente que aún figuren sucios.'],
            ['• <strong>Contactar ingresos por llegar en 48 horas</strong> para comenzar el proceso de Check In, según corresponda:<br>' +
             '&nbsp;&nbsp;- Plantilla pre-check in "Contacto 48 Hrs"<br>' +
             '&nbsp;&nbsp;- "Contacto 48 Hrs WCI y Pago Pendiente"<br>' +
             '&nbsp;&nbsp;- "Contacto 48 Hrs WCI Pendiente"<br>' +
             '&nbsp;&nbsp;- "Contacto 48 Hrs Pago Pendiente"'],
            ['• <strong>Contactar ingresos del día siguiente</strong> que aún tengan algún proceso pendiente:<br>' +
             '&nbsp;&nbsp;- Plantilla pre-check in "Contacto 24 Hrs WCI y Pago Pendiente"<br>' +
             '&nbsp;&nbsp;- "Contacto 24 Hrs WCI Pendiente"<br>' +
             '&nbsp;&nbsp;- "Contacto 24 Hrs Pago Pendiente"'],
            ['• Enviar plantilla de "agradecimiento" a las reservas hechas en el día.'],
            ['• Enviar a Nadina el reporte de desayunos.'],
            ['• Contactarse y organizar las reservas próximas a su llegada en Baires Belgrano.'],
            ['• <strong>Aldea Andina:</strong> Contestar los mensajes recibidos en las OTAs (Booking, Expedia, Airbnb).'],
            ['• Verificar reservas sin contacto telefónico y contactarlas a través de la extranet correspondiente o mail, para informarles que nos escriban a nuestro WUP.'],
            ['• Enviar planilla "Pre Check Out Positivo" a las salidas del día siguiente (entre 19 y 21 hrs).'],
            ['• <strong>Cierre:</strong> Verificar que todos los mails hayan sido realizados o respondidos (bandeja de entrada vacía) y dejar Trello actualizado.']
        ]
    }],
    footer: `
        <a href="Media/CheckTT.docx" class="download-btn" download="CheckTT.docx">
            <svg class="download-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            Descargar Checklist Turno Tarde
        </a>
    `
},
        tn: {
    title: 'CheckList Turno Noche - Auditoría',
    sections: [{
        name: 'Tareas Iniciales y Auditoría',
        data: [
            ['Acciones iniciales:'],
            ['• Revisar Trello con novedades junto con el compañero saliente.'],
            ['• Revisar junto con TT los arribos pendientes (de haber) y reconfirmar juntos todos los requerimientos especiales para evitar sorpresas más tarde.'],
            ['<strong>AUDITORÍA (Todas las propiedades):</strong>'],
            ['• Verificar que todas las reservas In House tengan el Web Check In realizado.'],
            ['• Verificar que todas las reservas que correspondan tengan cargado y cobrado el Cleaning Fee.'],
            ['• Verificar que todas las reservas In House tengan realizado el pago total de su estadía.'],
            ['• Controlar que todas las reservas InHouse tengan correctamente cargados MERCADO - ORIGEN - AGENCIA - EMPRESA y TIPO DE RESERVA, según corresponda.'],
            ['• Verificar que se haya emitido factura para cobros por banco y recibo para WeTravel.'],
            ['• <strong>Rodar auditoría</strong> en todas las propiedades.'],
            ['<strong>LUEGO DE RODAR AUDITORÍA:</strong>'],
            ['• <strong>Todas las propiedades — Controlar carga automática Channel vs Venice:</strong><br>' +
             '&nbsp;&nbsp;- Que estén correctamente cargadas en Venice todas las reservas que figuran en el Channel para el día que comienza.<br>' +
             '&nbsp;&nbsp;- Que se hayan cargado correctamente en Venice todas las reservas generadas en el Channel durante el día que hemos cerrado.<br>' +
             '&nbsp;&nbsp;- Que estén correctamente cargadas en Venice todas las reservas a 3 días vista.'],
            ['• <strong>Todas las propiedades:</strong> Cobrar todas las reservas NRF generadas en el día que cerramos, a través de la plataforma de pago que corresponda según el hotel.'],
            ['• <strong>Todas las propiedades:</strong> Cobrar todas las reservas FLEXIBLES con ingreso dos días después de la fecha actual (ejemplo: si estamos empezando el día 10, cobrar las de ingreso el día 12).'],
            ['• <strong>Todas las propiedades:</strong> Cobrar todas las reservas de clientes en CTA CTE / TRANSFERENCIA / TARJETA VIRTUAL que hagan check out ese día.'],
            ['• <strong>Aldea Andina:</strong> Completar planilla de "Seguimiento planilla Aldea Andina".'],
            ['• <strong>Todas las propiedades:</strong> Verificar que no quede ningún Check Out del día con saldo a abonar; de lo contrario, informar al TM.'],
            ['• Ajustar a $0 todas las reservas que tengan saldos por diferencias en el tipo de cambio.'],
            ['• <strong>Milenia, Hache y Vidt:</strong> Generar QR de acceso para las reservas que ingresan en el día y enviarlos al WhatsApp de Host.'],
            ['• <strong>Aldea Andina:</strong> Generar accesos por TT Hotel, colocarlos en Trello y luego enviar los accesos cobrados y facturados 48 hs antes.'],
            ['• <strong>Todas las propiedades:</strong> Enviar a todos los que se hayan cobrado el recibo o factura junto con la plantilla "Contacto Pago Aprobado".'],
            ['• <strong>Todas las propiedades:</strong> Enviar la plantilla "Contacto - Pago Denegado" a todos los que no se hayan podido cobrar y, si corresponde, marcar la TC como inválida en la OTA.'],
            ['• <strong>Cierre final:</strong> Verificar mails realizados o respondidos (bandeja vacía), dejar Trello actualizado y realizar cierre de caja en Venice en los hoteles que corresponda.']
        ]
    }],
    footer: `
        <a href="Media/CheckTN.docx" class="download-btn" download="CheckTN.docx">
            <svg class="download-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            Descargar Checklist Turno Noche
        </a>
    `
}
    },
},independencia: {
    name: 'Independencia by iPPA',
    subsections: {
        links: {
            title: 'Links y contraseñas',
            sections: [
                {
                    name: 'Información General',
                    data: [
                        ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                        ['Link de pago Clover', '<a href="https://www5.ipg-online.com/vt/login" target="_blank">Login Clover</a>', 'Tienda : 5930714481477 / Usuario: Host', 'Argentina2028!!'],
                        ['Mail', '-', 'host.bahindependencia@ippa-hoteles.com', 'IPHoteles2026@'],
                        ['Tecnolav', '<a href="https://clientes.tecnolav.com.ar" target="_blank">Login Tecnolav</a>', 'host.bahindependencia@ippa-hoteles.com', 'Bahhotel2026'],
                    ]
                }
            ]
        },
        bedding: {
            title: 'Categoría y Bedding',
            sections: [
                {
                    name: 'Configuración de Habitaciones',
                    data: [
                        ['Categoría', 'Bedding', 'Notas'],
                        ['STD', '1 cama mat o twin + 1 camastro', '1 persona entra por camastro'],
                        ['SUP', '1 cama mat o twin + 1 camastro', '1 persona entra por camastro'],
                        ['1Door', '1 cama mat o twin + 2 camastros', '1 persona entra por camastro'],
                        ['2Door', '2 camas mat o twin + 2 camastros', '1 persona entra por camastro'],
                    ]
                }
            ]
        },
        bankData: {
            title: 'Datos Bancarios',
            sections: [
                {
                    name: 'Cuenta',
                    data: [
                        ['Concepto', 'Detalle'],
                        ['Razón Social', 'Rudi SA'],
                        ['Cuit', '30-71448142-4'],
                                                ['CBU', '0070677920000002471468'],
                                                ['Banco', 'Galicia'],
                    ]
                }
            ]
        },accesos: {
    title: 'Accesos',
    sections: [
        {
            name: 'Códigos de Cajas',
            data: [
                ['Caja', 'Apartamento', 'Contraseña'],
                ['1', '14D', '8962'],
                ['2', '14J', '6017'],
                ['3', '14E', '9225'],
                ['4', '14F', '8157'],
                ['5', '13E', '4559'],
                ['6', '13G', '0401'],
                ['7', '13H', '7015'],
                ['8', '14H', '5283'],
                ['9', '13F', '1786'],
                ['10', '14G', '6481'],
                ['15', '14I', '2305'],
            ]
        }
    ]
},
        cocheras: {
            title: 'Cocheras Independencia',
            sections: [
                {
                    name: 'Control y Disponibilidad de Cocheras',
                    customRender: 'cocherasIndependencia'
                }
            ]
        }
    }
},
            filiberto: {
                name: 'Filiberto by iPPA',
                subsections: {
                    links: {
                        title: 'Links y contraseñas',
                        sections: [
                            {
                                name: 'Información General',
                                data: [
                                    ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                                    ['Mail','-', 'host.filiberto@ippa-hoteles.com', 'IPHoteles2024@'],
                                    ['Trello', '<a href="https://id.atlassian.com/login?application=trello&continue=https%3A%2F%2Ftrello.com%2Fauth%2Fatlassian%2Fcallback%3Fdisplay%3DeyJ2ZXJpZmljYXRpb25TdHJhdGVneSI6InNvZnQifQ%253D%253D&display=eyJ2ZXJpZmljYXRpb25TdHJhdGVneSI6InNvZnQifQ%3D%3D" target="_blank">Login Trello</a>', 'host.filiberto@ippa-hoteles.com', 'IPHoteles2024'],
                                    ['TESA', '-', 'nahuelz', 'nahuelz1']
                                ]
                            },
                            {
                                name: 'Tecnología',
                                data: [
                                    ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                                    ['Roomcloud Host', '<a href="https://secure.roomcloud.net/be/owners_area/index.jsp" target="_blank">Login RoomCloud</a>', 'ippahost', 'Holasoyedy2026!']
                                ]
                            },
                            {
                                name: "OTA's",
                                data: [
                                    ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                                    ['BookiP', '<a href="https://prd-iph.opti-hospitalitysuite.com/auth/login/login.php" target="_blank">Login BookiP</a>', 'hostippa', 'Noviembre2026!'],
                                    ['Hyperguest', '<a href="https://app.hyperguest.com/login" target="_blank">Login Hyperguest</a>', 'host@ippa-hoteles.com', 'Pide confirmación por mail'],
                                    ['Despegar', '<a href="https://extranet.despegar.com/extranet-hotels/bkd/hotels/dashboard/6057403" target="_blank">Login Despegar</a>', 'Dana-Croatto', 'Argentina2027!'],
                                    ['Almundo', '<a href="https://jintranet.trendoperadora.com.br/extranet/login.aspx?ReturnUrl=%2fextranet%2falojamiento%2fdefault.aspx%3falojamiento%3d4157&alojamiento=4157" target="_blank">Login Almundo</a>', 'FilibertobyiPPA2', 'IPHoteles2025!!'],
                                    ['Hotelbeds', '<a href="https://maxiroom.hotelbeds.com/#/login" target="_blank">Login Hotelbeds</a>', 'IPPA', 'IPHoteles2026*'],
                                ]
                            }
                        ]
                    },
                    bedding: {
                        title: 'Categoría y Bedding',
                        sections: [
                            {
                                name: 'Configuración de Habitaciones',
                                data: [
                                    ['Hab con Terminación', 'Tipo de Habitación', 'Configuración', 'Notas'],
                                    ['02', 'Twin', 'Todas las habitaciones terminadas en 02', 'Dos camas individuales'],
                                    ['03', 'Matrimonial (MAT)', 'No se pueden separar', 'Incluye: 104, 105, 504'],
                                    ['06', 'Categoría Superior', 'Todas las habitaciones terminadas en 06', 'Mat + Cama/Tres camas'],
                                    ['01', 'Categoría Familiar', '', 'Todas menos la 501 Se pueden hacer cuádruple twin']
                                ]
                            }
                        ]
                    },
                    bankData: {
                        title: 'Datos Bancarios',
                        sections: [
                            {
                                name: 'Información de Cuenta',
                                struck: true,
                                data: [
                                    ['Concepto', 'Detalle'],
                                    ['Razón Social', 'NUEVA JUSTA SRL'],
                                    ['Número de cuenta', 'CC ARS 001-5760549-2'],
                                    ['Cuit', '30718562712'],
                                    ['CBU', '0270001410057605490023'],
                                    ['Alias', 'GRANA.GAFAS.DESPERTO']
                                ]
                            },
                            {
                                name: 'Información de Cuenta',
                                data: [
                                    ['Concepto', 'Detalle'],
                                    ['Razón Social', 'RUDI S A'],
                                    ['Número de cuenta', 'CC ARS 0001636-8 677-3'],
                                    ['Cuit', '30-71448142-4'],
                                    ['CBU', '0070677920000001636839']
                                ]
                            }
                        ]
                    },
                    accesos: {
                        title: 'Accesos',
                        sections: [
                            {
                                name: '',
                                customRender: 'accessLines',
                                lines: [
                                    {
                                        label: 'Habitaciones con cerraduras electrónicas',
                                        rooms: '206, 302, 303, 304, 402, 403, 405'
                                    },
                                    {
                                        label: 'Habitaciones con tarjeta magnética',
                                        rooms: '201, 202, 305, 306, 401, 404, 406, 502'
                                    }
                                ],
                                data: [
                                    ['Tipo', 'Habitaciones'],
                                    ['Habitaciones con cerraduras electrónicas', '206, 302, 303, 304, 402, 403, 405'],
                                    ['Habitaciones con tarjeta magnética', '201, 202, 305, 306, 401, 404, 406, 502'],
                                ]
                            }
                        ]
                    },
                    desayunos: {
                        title: 'Desayunos — Más cerca tuyo',
                        sections: [
                            {
                                name: 'Datos del Proveedor',
                                data: [
                                    ['Detalle', 'Información'],
                                    ['Nombre', 'Café "Más cerca tuyo" (Desayunador ubicado en PB de Filiberto, también tienen la terraza)'],
                                    ['Instagram', '<a href="https://www.instagram.com/mas_cerca_tuyo/" target="_blank">@mas_cerca_tuyo</a>'],
                                    ['Dirección', '<a href="https://www.google.com/maps/search/Juan+de+Dios+Filiberto+992?entry=gmail&source=g" target="_blank">Juan de Dios Filiberto 992</a>'],
                                    ['Contacto', 'Verónica Amato – 11 6676 9681'],
                                    ['Horario', 'Todos los días de 8 a 10hs (no cambia por partidos en cancha de Boca)']
                                ]
                            },
                            {
                                name: 'Opciones de Desayuno',
                                data: [
                                    ['Detalle'],
                                    [`<div style="line-height:1.65; max-width:900px;">
                                        <p style="margin-top:0;">El desayuno es <strong>continental</strong> (consta de tres componentes), y hay tres opciones:</p>
                                        <ul style="margin:0.75em 0 0 1.25em; padding:0;">
                                            <li style="margin-bottom:0.5em;">Café o infusión mediana a elección, dos medialunas y un jugo chico de naranja.</li>
                                            <li style="margin-bottom:0.5em;">Café o infusión mediana a elección, tostadas con dip de mermelada y queso crema.</li>
                                            <li style="margin-bottom:0.5em;">Café o infusión mediana a elección, tostado chico.</li>
                                        </ul>
                                        <p style="margin:1em 0 0; padding:10px 12px; background:#fef2f2; border-left:4px solid #dc2626; border-radius:4px; color:#b91c1c; font-weight:600;">
                                            <strong style="color:#991b1b;">Importante:</strong> Cualquier cosa extra que el pasajero requiera, lo puede solicitar allí de manera directa, pagándolo aparte. No tienen opción saludable en la carta.
                                        </p>
                                    </div>`]
                                ]
                            },
                            {
                                name: 'Procedimiento de envío diario',
                                data: [
                                    ['Detalle'],
                                    [`<div style="line-height:1.65; max-width:900px;">
                                        <p style="margin-top:0;"><strong>Operación:</strong> Envío de listado de huéspedes por mail al WhatsApp de <strong>Verónica Amato</strong> (11 6676 9681) la tarde anterior y a <strong>Recepción de Filiberto</strong> (<strong>solo Nombre, sin número de Rva</strong>) entre las <strong>18 y las 21hs</strong>.</p>
                                        <p style="margin:0.75em 0 0;">La cafetería solicitará al huésped el código de reserva iPPA (si dan el de la OTA por error, no pasa nada), y presentará quincenalmente la <strong>Liquidación de Desayunos efectivamente consumidos</strong> (con fecha, Nombre, código de reserva y opción de desayuno consumida).</p>
                                    </div>`]
                                ]
                            }
                        ]
                    }
                }
            },
            milenia: {
                name: 'Milenia by iPPA',
                subsections: {
                    links: {
                        title: 'Links y contraseñas',
                        sections: [
                            {
                                name: 'Información General',
                                data: [
                                    ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                                    ['Link de pago Clover', '<a href="https://www5.ipg-online.com/vt/login" target="_blank">Login Clover</a>', 'Tienda : 5930718528018 / Usuario: Host', 'Argentina2028!'],
                                    ['Hipcam', '-', 'asistente.operaciones@ippa-hoteles.com', 'IPHoteles2030!!'],
                                    ['Mail','-', 'host.mileniasoho@ippa-hoteles.com', 'IPHoteles2024'],
['Tecnolav', '<a href="https://clientes.tecnolav.com.ar" target="_blank">Login Tecnolav</a>', 'host.milenia@ippa-hoteles.com', 'Milenia2025'],
                                    ['Trello', '<a href="https://id.atlassian.com/login?application=trello&continue=https%3A%2F%2Ftrello.com%2Fauth%2Fatlassian%2Fcallback%3Fdisplay%3DeyJ2ZXJpZmljYXRpb25TdHJhdGVneSI6InNvZnQifQ%253D%253D&display=eyJ2ZXJpZmljYXRpb25TdHJhdGVneSI6InNvZnQifQ%3D%3D" target="_blank">Login Trello</a>', 'host.filiberto@ippa-hoteles.com', 'IPHoteles2024'],
                                    ['Roomcloud Host', '<a href="https://secure.roomcloud.net/be/owners_area/index.jsp" target="_blank">Login RoomCloud</a>', 'ippahost', 'Holasoyedy2026!'],
                                   
                                    ['We Travel', '<a href="https://www.wetravel.com/?utm_source=google&utm_medium=cpc&utm_campaign=23102652127-186858068379&utm_content=778068413481-wetravel&utm_term=wetravel&utm_campaign=Brand&utm_source=adwords&utm_medium=ppc&hsa_acc=8913619154&hsa_cam=23102652127&hsa_grp=186858068379&hsa_ad=778068413481&hsa_src=g&hsa_tgt=kwd-372105183025&hsa_kw=wetravel&hsa_mt=e&hsa_net=adwords&hsa_ver=3&gad_source=1&gad_campaignid=23102652127&gbraid=0AAAAAoi4PsPT9gN2QA3hdDwk-6ARGZmL_&gclid=Cj0KCQiA9OnJBhD-ARIsAPV51xPRLZ8haCw3CPua-emVmxcJbu2ewn1j3fy6lnq2v7pk8IhUAnZyXzQaAihwEALw_wcB" target="_blank">Login We travel</a>', 'host.insoho@ippa-hoteles.com', 'InSoho2025'],
                                    ['We Travel Rudi', '<a href="https://www.wetravel.com/?utm_source=google&utm_medium=cpc&utm_campaign=23102652127-186858068379&utm_content=778068413481-wetravel&utm_term=wetravel&utm_campaign=Brand&utm_source=adwords&utm_medium=ppc&hsa_acc=8913619154&hsa_cam=23102652127&hsa_grp=186858068379&hsa_ad=778068413481&hsa_src=g&hsa_tgt=kwd-372105183025&hsa_kw=wetravel&hsa_mt=e&hsa_net=adwords&hsa_ver=3&gad_source=1&gad_campaignid=23102652127&gbraid=0AAAAAoi4PsPT9gN2QA3hdDwk-6ARGZmL_&gclid=Cj0KCQiA9OnJBhD-ARIsAPV51xPRLZ8haCw3CPua-emVmxcJbu2ewn1j3fy6lnq2v7pk8IhUAnZyXzQaAihwEALw_wcB" target="_blank">Login We travel</a>', 'host1@ippa-hoteles.com', 'IPHoteles2025!! (Pide autenticador que se encuentra en el mail de recepcion@ippa-hoteles.com)'],

                                ]
                            },
                            {
                                name: "OTA's",
                                data: [
                                    ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                                    ['BookiP', '<a href="https://prd-iph.opti-hospitalitysuite.com/auth/login/login.php" target="_blank">Login BookiP</a>', 'hostippa', 'Noviembre2026!'],
                                    ['Hyperguest', '<a href="https://app.hyperguest.com/login" target="_blank">Login Hyperguest</a>', 'host@ippa-hoteles.com', 'Pide confirmación por mail'],
                                ]
                            }
                        ]
                    },
                    bedding: {
                        title: 'Categoría y Bedding',
                        sections: [
                            {
                                name: 'Configuración de Habitaciones',
                                data: [
                                    ['Bedding y Equipamiento','Número'],
                                    ['HABITACIONES HACIA EL FRENTE:','TODAS LAS 01 Y 02'],
                                    ['HABITACIONES HACIA EL CONTRAFRENTE:','TODAS LAS 03 Y 04'],
                                    ['HABITACIONES QUE NO SE HACEN TWIN:','604, 704, 901, 403'],
                                    ['NO TIENE SOFA CAMA:', '801, 802, 604, 704, 901, 902, 402, 502, 403, 601, 804, 302'],
                                    ['TIENEN MICROONDAS:','704 Y 604'],
                                    ['HABITACIONES CON 2 BAÑOS:','TODAS MENOS 901 Y 801']
                                ]
                            }
                        ]
                    },
                    mapping: {
                        title: 'Mapping',
                        sections: [
                            {
                                name: 'Estructura del edificio',
                                floors: [
                                    {
                                        floorLabel: 'PB / Duplex',
                                        rooms: {
                                            A: { unit: 'PB A', type: 'Loft', location: 'Contra Frente', isOurs: false, hasBalcony: false },
                                            B: { unit: 'Duplex', type: 'Loft', location: 'Contra Frente', isOurs: true, hasBalcony: false },
                                            C: null,
                                            D: null
                                        }
                                    },
                                    {
                                        floorLabel: 'Piso 1',
                                        rooms: {
                                            A: { unit: '101', type: 'Studio', location: 'Frente', isOurs: true, hasBalcony: true },
                                            B: { unit: '102', type: 'Studio Superior', location: 'Frente', isOurs: false, hasBalcony: true },
                                            C: { unit: '103', type: 'Studio', location: 'Contra Frente', isOurs: true, hasBalcony: true },
                                            D: { unit: '104', type: 'Studio Superior', location: 'Contra Frente', isOurs: false, hasBalcony: true }
                                        }
                                    },
                                    {
                                        floorLabel: 'Piso 2',
                                        rooms: {
                                            A: { unit: '201', type: 'Studio', location: 'Frente', isOurs: true, hasBalcony: true },
                                            B: { unit: '202', type: 'Studio Superior', location: 'Frente', isOurs: true, hasBalcony: true },
                                            C: { unit: '203', type: 'Studio', location: 'Contra Frente', isOurs: true, hasBalcony: true },
                                            D: { unit: '204', type: 'Studio Superior', location: 'Contra Frente', isOurs: true, hasBalcony: true }
                                        }
                                    },
                                    {
                                        floorLabel: 'Piso 3',
                                        rooms: {
                                            A: { unit: '301', type: 'Studio', location: 'Frente', isOurs: true, hasBalcony: true },
                                            B: { unit: '302', type: 'Studio Superior', location: 'Frente', isOurs: true, hasBalcony: true },
                                            C: { unit: '3C', type: 'Studio', location: 'Contra Frente', isOurs: false, hasBalcony: true },
                                            D: { unit: '304', type: 'Studio Superior', location: 'Contra Frente', isOurs: true, hasBalcony: true }
                                        }
                                    },
                                    {
                                        floorLabel: 'Piso 4',
                                        rooms: {
                                            A: { unit: '401', type: 'Studio', location: 'Frente', isOurs: true, hasBalcony: true },
                                            B: { unit: '402', type: 'Studio Superior', location: 'Frente', isOurs: true, hasBalcony: true },
                                            C: { unit: '403', type: 'Studio', location: 'Contra Frente', isOurs: true, hasBalcony: true },
                                            D: { unit: '404', type: 'Studio Superior', location: 'Contra Frente', isOurs: true, hasBalcony: true }
                                        }
                                    },
                                    {
                                        floorLabel: 'Piso 5',
                                        rooms: {
                                            A: { unit: '501', type: 'Studio', location: 'Frente', isOurs: true, hasBalcony: true },
                                            B: { unit: '502', type: 'Studio Superior', location: 'Frente', isOurs: true, hasBalcony: true },
                                            C: { unit: '503', type: 'Studio', location: 'Contra Frente', isOurs: false, hasBalcony: true },
                                            D: { unit: '504', type: 'Studio Superior', location: 'Contra Frente', isOurs: true, hasBalcony: true }
                                        }
                                    },
                                    {
                                        floorLabel: 'Piso 6',
                                        rooms: {
                                            A: { unit: '601', type: 'Studio', location: 'Frente', isOurs: true, hasBalcony: true },
                                            B: { unit: '6B', type: 'Studio Superior', location: 'Frente', isOurs: false, hasBalcony: true },
                                            C: { unit: '6C', type: 'Studio', location: 'Contra Frente', isOurs: false, hasBalcony: true },
                                            D: { unit: '604', type: 'Studio Superior', location: 'Contra Frente', isOurs: false, hasBalcony: true }
                                        }
                                    },
                                    {
                                        floorLabel: 'Piso 7',
                                        rooms: {
                                            A: { unit: '701', type: 'Studio', location: 'Frente', isOurs: true, hasBalcony: true },
                                            B: { unit: '7B', type: 'Studio Superior', location: 'Frente', isOurs: false, hasBalcony: true },
                                            C: { unit: '703', type: 'Studio', location: 'Contra Frente', isOurs: true, hasBalcony: true },
                                            D: { unit: '704', type: 'Studio Superior', location: 'Contra Frente', isOurs: false, hasBalcony: true }
                                        }
                                    },
                                    {
                                        floorLabel: 'Piso 8',
                                        rooms: {
                                            A: { unit: '801', type: 'Studio', location: 'Frente', isOurs: true, hasBalcony: true },
                                            B: { unit: '802', type: 'Studio Superior', location: 'Frente', isOurs: true, hasBalcony: true },
                                            C: { unit: '803', type: 'Studio', location: 'Contra Frente', isOurs: true, hasBalcony: true },
                                            D: { unit: '804', type: 'Studio Superior', location: 'Contra Frente', isOurs: true, hasBalcony: true }
                                        }
                                    },
                                    {
                                        floorLabel: 'Piso 9',
                                        rooms: {
                                            A: { unit: '901', type: 'Studio', location: 'Frente', isOurs: true, hasBalcony: true },
                                            B: { unit: '902', type: 'Studio Superior', location: 'Frente', isOurs: true, hasBalcony: true },
                                            C: { unit: '903', type: 'Studio', location: 'Contra Frente', isOurs: true, hasBalcony: true },
                                            D: { unit: '904', type: 'Studio Superior', location: 'Contra Frente', isOurs: true, hasBalcony: true }
                                        }
                                    }
                                ]
                            }
                        ]
                    },
                    desayunos: {
                        title: 'Desayunos',
                        sections: [
                            {
                                name: 'Menú de Desayuno',
                                data: [
                                    ['Detalle'],
                                    [`<div style="line-height: 1.8; padding: 10px;">
                                        <p><strong>1 opción de comida entre:</strong></p>
                                        <ul>
                                            <li>2 medialunas</li>
                                            <li>1 medialuna rellena (jamón y queso; queso y tomate ó dulce de leche)</li>
                                            <li>1 croissant</li>
                                            <li>3 chipas de queso</li>
                                            <li>1 scon de queso</li>
                                            <li>1 bowl con huevos revueltos</li>
                                        </ul>

                                        <p><strong>1 opción de bebida:</strong></p>
                                        <ul>
                                            <li>1 té o café de la carta (el que quieran)</li>
                                        </ul>
                                        <p>+ 1 jugo de naranja</p>
                                    </div>`]
                                ]
                            }
                        ]
                    },
                    bankData: {
                        title: 'Datos Bancarios',
                        sections: [
                            {
                                name: 'Información de Cuenta (ARS)',
                                data: [
                                    ['Concepto', 'Detalle'],
                                    ['Razón Social', 'FIDEICOMISO STAY HOME FIDEICOM '],
                                    ['Cuit', '30718528018'],
                                    ['Tipo y número de cuenta corriente en pesos ', '429-019952/2'],
                                    ['CBU', '0720429020000001995222'],
                                    ['Alias', 'milenia.by.ippa'],
                                ]
                            },
                            {
                                name: 'Información de Cuenta (USD)',
                                data: [
                                    ['Concepto', 'Detalle'],
                                    ['Beneficiary', 'Nassimoff Jonathan Javier'],
                                    ['Beneficiary Adress', '18800 NE 29th AVE #514 33180 Aventura'],
                                    ['Account Numer ', '6389525129'], 
                                    ['ABA/Routing', '121000248'], 
                                    ['Bank Adress', '420 montgomery St. San Francisco , CA 94104'] ,
['Bank Name', 'Wells Fargo Bank'] ,

                                ]
                            }
                        ]
                    }
                }
            },
            mileniaVidt: {
                name: 'Milenia Vidt by iPPA',
                subsections: {
                    links: {
                        title: 'Links y contraseñas',
                        sections: [
                            {
                                name: 'Información General',
                                data: [
                                    ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                                    ['Link de pago Clover', '<a href="https://www5.ipg-online.com/vt/login" target="_blank">Login Clover</a>', 'Tienda : 5930718528066 / Usuario: Host', 'IPHoteles2030!!'],
                                    ['Mail Milenia Vidt', '-', 'Host.mileniavidt@ippa-hoteles.com', 'IPHoteles2026&'],
                                    ['Wifi', 'Todos los pisos', 'Milenia Vidt by iPPA', 'conectate'],
                                    
                                ]
                            }
                        ]
                    },
                    bedding: {
                        title: 'Categoría y Bedding',
                        sections: [
                            {
                                name: 'Configuración de Habitaciones',
                                data: [
                                    ['Bedding y Equipamiento', 'Número'],
                                    ['DPTO Standar:', '1 ambiente'],
                                    ['DPTO Superior:', '2 ambientes'],
                                    ['DUPLEX:', '2 pisos'],
                                    ['DEPTO 802:', '2 ambientes. Balcón que recorre toda la esquina; apartamento en forma de L'],
                                    ['BEDDING (TODAS LAS HABITACIONES):', '1 cama matrimonial (también se pueden hacer twin las camas) + 1 sofá cama para 1 persona'],
                                    ['SE HACEN MAT O TWIN:', 'Todas las habitaciones'],
                                ]
                            }
                        ]
                    },
                    desayunos: {
                        title: 'Desayuno Café Registrado',
                        sections: [
                            {
                                name: 'Datos del Proveedor',
                                data: [
                                    ['Detalle', 'Información'],
                                    ['Nombre', 'Café Registrado, suc. Plaza Güemes'],
                                    ['Web', '<a href="https://www.caferegistrado.com" target="_blank">www.caferegistrado.com</a>'],
                                    ['Dirección', 'Av. Medrano 1881 (a 200 metros de Milenia Vidt, en Palermo Soho)'],
                                    ['Contacto Comercial', 'Fernanda Pérez – 11 3041 2891'],
                                    ['Contacto Operativo', '<a href="mailto:plazaguemes@caferegistrado.com">plazaguemes@caferegistrado.com</a>'],
                                    ['Horario', 'Todos los días de 8 a 20 hs. Abre los feriados.'],
                                    ['Guarda equipaje', 'No presta este servicio.']
                                ]
                            },
                            {
                                name: 'Procedimiento Operativo',
                                data: [
                                    ['Detalle'],
                                    [`<div style="line-height:1.65; max-width:900px;">
                                        <p style="margin-top:0;">Operación <strong>igual que el resto de las cafeterías</strong> con convenio de desayuno:</p>
                                        <ol style="margin:0.75em 0 0 1.25em; padding:0;">
                                            <li style="margin-bottom:0.75em;">Entre las <strong>7:00 y las 7:30 hs</strong>, enviar por mail a la operación de la cafetería (<a href="mailto:plazaguemes@caferegistrado.com">plazaguemes@caferegistrado.com</a>) el <strong>listado de huéspedes</strong> que desayunan ese día.</li>
                                            <li style="margin-bottom:0.75em;">El listado debe incluir <strong>solo el nombre</strong> del huésped. <strong>No</strong> incluir el número de reserva.</li>
                                            <li style="margin-bottom:0.75em;">En el local, la cafetería solicitará al huésped el <strong>código de reserva iPPA</strong>. Si el huésped entrega por error el código de la OTA, no hay inconveniente.</li>
                                            <li style="margin-bottom:0.75em;">La cafetería presentará <strong>quincenalmente</strong> la <strong>Liquidación de Desayunos</strong> efectivamente consumidos, con: fecha, nombre, código de reserva y opción de desayuno consumida.</li>
                                        </ol>
                                    </div>`]
                                ]
                            },
                            {
                                name: 'Menú de Desayuno Continental',
                                data: [
                                    ['Detalle', 'Información'],
                                    ['Tipo', 'Desayuno continental (consta de tres componentes). El huésped elige una de las siguientes opciones:'],
                                    ['Opción 1', 'Café o infusión mediana a elección, dos medialunas y un jugo chico de naranja'],
                                    ['Opción 2', 'Café o infusión mediana a elección, tostadas con dip de mermelada y queso crema'],
                                    ['Opción 3', 'Café o infusión mediana a elección, yogurt chico y plato de frutas'],
                                    ['Extras', 'Cualquier cosa extra que el pasajero requiera puede solicitarla directamente en el local.']
                                ]
                            }
                        ]
                    },
                    bankData: {
                        title: 'Datos Bancarios',
                        sections: [
                            {
                                name: 'Información de Cuenta (ARS)',
                                data: [
                                    ['Concepto', 'Detalle'],
                                    ['Razón Social', 'FIDEICOMISO STAY HOME FIDEICOM'],
                                    ['Cuit', '30718528018'],
                                    ['Tipo y número de cuenta corriente en pesos', '429-025036/8'],
                                    ['CBU', '0720429020000002503686'],
                                    ['Alias', 'ANALOGIA.MISA.REBAJO'],
                                ]
                            }
                        ]
                    }
                }
            },
            reservas: {
                            name: 'Reservas',
                            subsections: {
                                links: {
                                    title: 'Links y contraseñas',
                                    sections: [
                                        {
                                            name: 'Información General',
                                            data: [
                                                ['Nombre', 'Link', 'Usuario', 'Contraseña'],
                                                ['Mail Reservas', '-', 'reservas@ippa-hoteles.com', 'IPHoteles2024$'],
                                                ['We Speak', '<a href="https://app.wespeak.pro/dashboard" target="_blank">Acceder</a>', 'host@ippa-hoteles.com', 'Pide confirmación por mail'],
                                            ]
                                        }
                                    ]
                                }
                            }
                        }
                    };
                    

                    
let currentHotelId = null;
let currentSubsectionId = null;
let copyToastTimer = null;
let activeHighlightQuery = '';
let highlightMatches = [];
let activeHighlightIndex = -1;

function expandAllHotels() {
    document.querySelectorAll('.hotel-subsections').forEach((node) => node.classList.add('show'));
    document.querySelectorAll('.arrow').forEach((node) => node.classList.add('expanded'));
}

function collapseAllHotels() {
    document.querySelectorAll('.hotel-subsections').forEach((node) => node.classList.remove('show'));
    document.querySelectorAll('.arrow').forEach((node) => node.classList.remove('expanded'));
}

function showCopyToast(message = 'Copiado') {
    const toast = document.getElementById('copy-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    if (copyToastTimer) clearTimeout(copyToastTimer);
    copyToastTimer = setTimeout(() => toast.classList.remove('show'), 1300);
}

async function copyCellValue(rawValue) {
    try {
        await navigator.clipboard.writeText(rawValue);
        showCopyToast('Copiado');
    } catch (err) {
        showCopyToast('No se pudo copiar');
    }
}

function getPlainCellValue(htmlValue) {
    const holder = document.createElement('div');
    holder.innerHTML = htmlValue;
    const anchor = holder.querySelector('a');
    if (anchor?.href) return anchor.href;
    return holder.textContent.trim();
}

function shouldAddCopyButton(headers, cellHtml, colIndex, rowIndex) {
    if (rowIndex === 0) return false;
    const header = (headers[colIndex] || '').toLowerCase();
    const hasAnchor = /<a\s/i.test(cellHtml);
    return hasAnchor || header.includes('usuario') || header.includes('contraseña') || header.includes('link') || header.includes('código') || header.includes('codigo');
}

function isPasswordColumnHeader(headerText) {
    const header = String(headerText || '').toLowerCase();
    return header.includes('contraseña') || header.includes('contrasena');
}

function buildPasswordKey(hotelId, subsectionId, sectionIndex, rowIndex, colIndex) {
    return `${hotelId}__${subsectionId}__s${sectionIndex}__r${rowIndex}__c${colIndex}`
        .replace(/[^a-zA-Z0-9_-]/g, '_')
        .slice(0, 128);
}

function createEditablePasswordCell({
    passwordKey,
    hotelId,
    hotelName,
    subsectionId,
    sectionName,
    label,
    defaultValue
}) {
    const currentVal = window.passwordSystem
        ? window.passwordSystem.getPassword(passwordKey, defaultValue)
        : defaultValue;

    const wrapper = document.createElement('div');
    wrapper.className = 'cell-with-copy password-edit-wrapper';
    wrapper.dataset.passwordKey = passwordKey;

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'password-edit-input';
    input.value = currentVal;
    input.dataset.savedValue = currentVal;
    input.placeholder = 'Sin contraseña';
    input.setAttribute('aria-label', `Contraseña de ${label || 'registro'}`);

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'password-save-btn';
    saveBtn.textContent = 'Guardar';
    saveBtn.disabled = true;

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'copy-btn';
    copyBtn.textContent = 'Copiar';
    copyBtn.addEventListener('click', () => copyCellValue(input.value));

    const syncDirtyState = () => {
        const isDirty = input.value !== input.dataset.savedValue;
        saveBtn.disabled = !isDirty;
        saveBtn.classList.toggle('is-dirty', isDirty);
        if (isDirty) {
            saveBtn.classList.remove('is-saved');
            saveBtn.textContent = 'Guardar';
        }
    };

    const handleSave = async () => {
        if (!window.passwordSystem || typeof window.passwordSystem.savePassword !== 'function') {
            alert('El sistema de guardado todavía se está inicializando.');
            return;
        }
        const newVal = input.value;
        const prevVal = input.dataset.savedValue ?? '';
        if (newVal === prevVal) return;

        saveBtn.disabled = true;
        saveBtn.textContent = 'Guardando...';
        try {
            await window.passwordSystem.savePassword({
                key: passwordKey,
                hotelId,
                hotelName,
                subsectionId,
                sectionName,
                label,
                value: newVal,
                previousValue: prevVal
            });
            input.dataset.savedValue = newVal;
            saveBtn.classList.remove('is-dirty');
            saveBtn.classList.add('is-saved');
            saveBtn.textContent = 'Guardado ✓';
            setTimeout(() => {
                if (input.value === input.dataset.savedValue) {
                    saveBtn.classList.remove('is-saved');
                    saveBtn.textContent = 'Guardar';
                    saveBtn.disabled = true;
                }
            }, 1600);
        } catch (err) {
            console.error('Error guardando contraseña:', err);
            alert(err?.message || 'No se pudo guardar la contraseña en Firebase.');
            saveBtn.disabled = false;
            saveBtn.textContent = 'Guardar';
            saveBtn.classList.add('is-dirty');
        }
    };

    input.addEventListener('input', syncDirtyState);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSave();
        }
    });
    saveBtn.addEventListener('click', handleSave);

    wrapper.appendChild(input);
    wrapper.appendChild(saveBtn);
    wrapper.appendChild(copyBtn);
    return wrapper;
}

window.addEventListener('ippa:passwords-updated', () => {
    if (!window.passwordSystem) return;
    document.querySelectorAll('.password-edit-wrapper[data-password-key]').forEach((wrapper) => {
        const key = wrapper.dataset.passwordKey;
        const input = wrapper.querySelector('.password-edit-input');
        const saveBtn = wrapper.querySelector('.password-save-btn');
        if (!key || !input) return;
        const remoteVal = window.passwordSystem.getPassword(key, input.dataset.savedValue ?? '');
        const isEditing = document.activeElement === input || input.value !== input.dataset.savedValue;
        if (!isEditing && input.value !== remoteVal) {
            input.value = remoteVal;
            input.dataset.savedValue = remoteVal;
            if (saveBtn) {
                saveBtn.disabled = true;
                saveBtn.classList.remove('is-dirty', 'is-saved');
                saveBtn.textContent = 'Guardar';
            }
        }
    });
});


function renderCocherasIndependenciaSection(section, tableContainer) {
    const sectionWrapper = document.createElement('div');
    sectionWrapper.className = 'cocheras-embedded-wrapper';

    const headerBar = document.createElement('div');
    headerBar.className = 'cocheras-embedded-header';
    headerBar.innerHTML = `
        <div class="cocheras-embedded-info">
            <p>Disponibilidad y registro de cocheras en tiempo real (Cocheras 30, 33, 34, 35 y 36). Sincronizado con Firebase.</p>
        </div>
        <div class="cocheras-embedded-actions">
            <button type="button" class="cocheras-action-btn" onclick="window.cocherasSystem && window.cocherasSystem.openDrawer()">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                </svg>
                <span>Desplegar abajo</span>
            </button>
            <button type="button" class="cocheras-action-btn" onclick="window.cocherasSystem && window.cocherasSystem.saveAllCocheras('emb-')">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                    <polyline points="17 21 17 13 7 13 7 21"></polyline>
                    <polyline points="7 3 7 8 15 8"></polyline>
                </svg>
                <span>Guardar Todo</span>
            </button>
        </div>
    `;
    sectionWrapper.appendChild(headerBar);

    const gridContainer = document.createElement('div');
    gridContainer.className = 'cocheras-grid';
    gridContainer.id = 'cocheras-embedded-grid';
    sectionWrapper.appendChild(gridContainer);

    tableContainer.appendChild(sectionWrapper);

    if (window.cocherasSystem && typeof window.cocherasSystem.renderGrid === 'function') {
        window.cocherasSystem.renderGrid(gridContainer, 'emb-');
    }
}

function renderMasterDoorCodesSection(section, tableContainer) {
    const rows = (section.data || []).slice(1);
    const wrapper = document.createElement('div');
    wrapper.className = 'master-codes-box';

    rows.forEach((row) => {
        const name = String(row[0] || '');
        const code = String(row[1] || '');
        const item = document.createElement('div');
        item.className = 'master-codes-row';

        const nameEl = document.createElement('span');
        nameEl.className = 'master-codes-name';
        nameEl.textContent = name;

        const codeEl = document.createElement('span');
        codeEl.className = 'master-codes-code';
        codeEl.textContent = code;

        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.type = 'button';
        copyBtn.textContent = 'Copiar';
        copyBtn.addEventListener('click', () => copyCellValue(code));

        item.appendChild(nameEl);
        item.appendChild(codeEl);
        item.appendChild(copyBtn);
        wrapper.appendChild(item);
    });

    tableContainer.appendChild(wrapper);

    if (activeHighlightQuery) {
        applyTextHighlight(wrapper, activeHighlightQuery);
    }
}

function renderMasterDoorNotesSection(section, tableContainer) {
    const wrapper = document.createElement('div');
    wrapper.className = 'master-codes-box master-codes-notes-box';

    (section.items || []).forEach((itemText) => {
        const item = document.createElement('div');
        item.className = 'master-codes-row';

        const nameEl = document.createElement('span');
        nameEl.className = 'master-codes-name';
        nameEl.textContent = itemText;

        item.appendChild(nameEl);
        wrapper.appendChild(item);
    });

    if (section.note || section.noteCode) {
        const noteRow = document.createElement('div');
        noteRow.className = 'master-codes-row master-codes-note-row';

        const noteEl = document.createElement('span');
        noteEl.className = 'master-codes-note';
        noteEl.textContent = section.note || '';

        noteRow.appendChild(noteEl);

        if (section.noteCode) {
            const codeEl = document.createElement('span');
            codeEl.className = 'master-codes-code';
            codeEl.textContent = section.noteCode;

            const copyBtn = document.createElement('button');
            copyBtn.className = 'copy-btn';
            copyBtn.type = 'button';
            copyBtn.textContent = 'Copiar';
            copyBtn.addEventListener('click', () => copyCellValue(section.noteCode));

            noteRow.appendChild(codeEl);
            noteRow.appendChild(copyBtn);
        }

        wrapper.appendChild(noteRow);
    }

    tableContainer.appendChild(wrapper);

    if (activeHighlightQuery) {
        applyTextHighlight(wrapper, activeHighlightQuery);
    }
}

function renderAccessLinesSection(section, tableContainer) {
    const wrapper = document.createElement('div');
    wrapper.className = 'access-lines-box';

    (section.lines || []).forEach((line) => {
        const item = document.createElement('p');
        item.className = 'access-line';

        const labelEl = document.createElement('span');
        labelEl.className = 'access-line-label';
        labelEl.textContent = `${line.label}: `;

        const roomsEl = document.createElement('span');
        roomsEl.className = 'access-line-rooms';
        roomsEl.textContent = line.rooms;

        item.appendChild(labelEl);
        item.appendChild(roomsEl);
        wrapper.appendChild(item);
    });

    tableContainer.appendChild(wrapper);

    if (activeHighlightQuery) {
        applyTextHighlight(wrapper, activeHighlightQuery);
    }
}

function formatBankSectionAsText(section) {
    const rows = (section.data || []).slice(1);
    if (!rows.length) return '';
    const pairs = rows.map((row) => {
        const label = getPlainCellValue(String(row[0] || ''));
        const value = row
            .slice(1)
            .map((cell) => getPlainCellValue(String(cell || '')))
            .join(' | ')
            .trim();
        return [label, value];
    });
    const maxLabelLength = pairs.reduce((max, [label]) => Math.max(max, label.length), 0);
    return pairs
        .map(([label, value]) => `${label.padEnd(maxLabelLength, ' ')} : ${value}`)
        .join('\n');
}

function renderBankDataSection(section, tableContainer) {
    const wrapper = document.createElement('div');
    wrapper.className = section.struck ? 'bank-copy-wrapper bank-copy-struck' : 'bank-copy-wrapper';

    const textBlock = formatBankSectionAsText(section);

    const pre = document.createElement('pre');
    pre.className = 'bank-copy-block';
    pre.textContent = textBlock;

    const copyButton = document.createElement('button');
    copyButton.className = 'copy-btn bank-copy-btn';
    copyButton.type = 'button';
    copyButton.textContent = 'Copiar todos los datos bancarios';
    copyButton.addEventListener('click', () => copyCellValue(textBlock));

    wrapper.appendChild(pre);
    wrapper.appendChild(copyButton);
    tableContainer.appendChild(wrapper);

    if (activeHighlightQuery) {
        applyTextHighlight(wrapper, activeHighlightQuery);
    }
}

function renderAlarmaCodesSection(section, tableContainer) {
    const codes = section.codes || [];
    const allText = codes.map(([depto, codigo]) => `${depto}\t${codigo}`).join('\n');

    const toolbar = document.createElement('div');
    toolbar.className = 'alarm-codes-toolbar';
    const copyAllBtn = document.createElement('button');
    copyAllBtn.className = 'copy-btn bank-copy-btn';
    copyAllBtn.type = 'button';
    copyAllBtn.textContent = 'Copiar todos los códigos';
    copyAllBtn.addEventListener('click', () => copyCellValue(allText));
    toolbar.appendChild(copyAllBtn);
    tableContainer.appendChild(toolbar);

    const splitIndex = Math.ceil(codes.length / 2);
    const columns = [codes.slice(0, splitIndex), codes.slice(splitIndex)];

    const gridWrapper = document.createElement('div');
    gridWrapper.className = 'alarm-codes-columns';

    columns.forEach((columnCodes) => {
        const table = document.createElement('table');
        table.className = 'alarm-codes-table';
        table.innerHTML = `
            <thead><tr><th>Depto</th><th>Código</th><th></th></tr></thead>
            <tbody></tbody>
        `;
        const tbody = table.querySelector('tbody');
        columnCodes.forEach(([depto, codigo]) => {
            const tr = document.createElement('tr');
            const deptoTd = document.createElement('td');
            deptoTd.className = 'alarm-depto';
            deptoTd.textContent = depto;
            const codigoTd = document.createElement('td');
            codigoTd.className = 'alarm-codigo';
            codigoTd.textContent = codigo;
            const actionTd = document.createElement('td');
            actionTd.className = 'alarm-copy-cell';
            const copyBtn = document.createElement('button');
            copyBtn.className = 'copy-btn';
            copyBtn.type = 'button';
            copyBtn.textContent = 'Copiar';
            copyBtn.addEventListener('click', () => copyCellValue(codigo));
            actionTd.appendChild(copyBtn);
            tr.appendChild(deptoTd);
            tr.appendChild(codigoTd);
            tr.appendChild(actionTd);
            tbody.appendChild(tr);
        });
        const colWrap = document.createElement('div');
        colWrap.className = 'alarm-codes-column';
        colWrap.appendChild(table);
        gridWrapper.appendChild(colWrap);
    });

    tableContainer.appendChild(gridWrapper);
    if (activeHighlightQuery) {
        applyTextHighlight(gridWrapper, activeHighlightQuery);
    }
}

function renderMileniaMappingSection(section, tableContainer) {
    const legend = document.createElement('div');
    legend.className = 'mapping-legend';
    legend.innerHTML = `
        <span class="mapping-legend-item"><span class="mapping-legend-dot is-ours"></span>iPPA</span>
        <span class="mapping-legend-item"><span class="mapping-legend-dot is-external"></span>No Pertenece</span>
    `;
    tableContainer.appendChild(legend);

    const wrapper = document.createElement('div');
    wrapper.className = 'mapping-grid-wrapper';
    const leftColumn = document.createElement('div');
    leftColumn.className = 'mapping-grid-column';
    const rightColumn = document.createElement('div');
    rightColumn.className = 'mapping-grid-column';

    const floors = section.floors || [];
    const splitIndex = Math.ceil(floors.length / 2);

    floors.forEach((floor, floorIndex) => {
        const card = document.createElement('div');
        card.className = 'mapping-floor-card';
        card.style.setProperty('--floor-index', String(floorIndex));

        const title = document.createElement('div');
        title.className = 'mapping-floor-title';
        title.textContent = floor.floorLabel;
        card.appendChild(title);

        const labels = document.createElement('div');
        labels.className = 'mapping-row-labels';
        labels.innerHTML = '<span>Frente</span><span>Contra Frente</span>';
        card.appendChild(labels);

        const grid = document.createElement('div');
        grid.className = 'mapping-floor-grid';

        ['A', 'B', 'C', 'D'].forEach((slot) => {
            const room = floor.rooms?.[slot] || null;
            const isOurs = Boolean(room?.isOurs);
            const cell = document.createElement('div');
            cell.className = `mapping-room-cell ${isOurs ? 'is-ours' : 'is-external'}`;
            if (isOurs && room?.unit) {
                cell.textContent = room.unit;
            }
            const balconyText = room?.hasBalcony === false ? 'No' : 'Si';
            cell.setAttribute(
                'data-tooltip',
                isOurs
                    ? `Unidad: ${room.unit} · Tipo: ${room.type} · Ubicacion: ${room.location} · Balcon: ${balconyText} · Hotel: iPPA`
                    : 'Hotel: No Pertenece'
            );
            grid.appendChild(cell);
        });

        card.appendChild(grid);
        if (floorIndex < splitIndex) {
            leftColumn.appendChild(card);
        } else {
            rightColumn.appendChild(card);
        }
    });

    wrapper.appendChild(leftColumn);
    wrapper.appendChild(rightColumn);
    tableContainer.appendChild(wrapper);
}

function escapeHtmlText(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function sanitizeHtmlCell(rawHtml) {
    if (rawHtml === null || rawHtml === undefined) return '';
    let safe = String(rawHtml);
    // Bloquear etiquetas ejecutables y atributos on* (Anti-XSS)
    safe = safe.replace(/<\s*(script|iframe|object|embed|form|meta|link)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '');
    safe = safe.replace(/<\s*(script|iframe|object|embed|form|meta|link)[^>]*\/?>/gi, '');
    safe = safe.replace(/\bon\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
    safe = safe.replace(/href\s*=\s*["']?\s*(?:javascript|data|vbscript):[^"'\s>]*/gi, 'href="#"');
    // Forzar rel="noopener noreferrer" y referrerpolicy="no-referrer" (Anti-Tabnabbing / Anti-Phishing)
    safe = safe.replace(/<a\b([^>]*)>/gi, (match, attrs) => {
        let cleanAttrs = attrs
            .replace(/\brel\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
            .replace(/\breferrerpolicy\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
        return `<a${cleanAttrs} rel="noopener noreferrer" referrerpolicy="no-referrer">`;
    });
    return safe;
}

function runGlobalSearch() {
    if (typeof window.isHotelAllowed === 'function' && !window.isHotelAllowed('generalLinks')) {
        return;
    }
    const query = (document.getElementById('global-search')?.value || '').trim().toLowerCase();
    if (!query) return;
    const matches = [];
    Object.entries(hotelsData).forEach(([hotelId, hotel]) => {
        Object.entries(hotel.subsections || {}).forEach(([subsectionId, subsection]) => {
            (subsection.sections || []).forEach((section, sectionIndex) => {
                const headers = section.data?.[0] || [];
                (section.data || []).slice(1).forEach((row, idxOffset) => {
                    const rowIndex = idxOffset + 1;
                    const effectiveRow = row.map((cell, colIndex) => {
                        if (isPasswordColumnHeader(headers[colIndex]) && window.passwordSystem) {
                            const key = buildPasswordKey(hotelId, subsectionId, sectionIndex, rowIndex, colIndex);
                            return window.passwordSystem.getPassword(key, getPlainCellValue(String(cell)));
                        }
                        return cell;
                    });
                    const combined = effectiveRow.map((cell) => String(cell).toLowerCase()).join(' ');
                    if (combined.includes(query)) {
                        matches.push({
                            hotelId,
                            subsectionId,
                            hotelName: hotel.name,
                            subsectionTitle: subsection.title,
                            sectionName: section.name,
                            row: effectiveRow
                        });
                    }
                });
            });
        });
    });
    renderSearchResults(matches, query);
}

function clearGlobalSearch() {
    const input = document.getElementById('global-search');
    if (input) input.value = '';
    activeHighlightQuery = '';
    highlightMatches = [];
    activeHighlightIndex = -1;
}

function renderSearchResults(results, query) {
    if (typeof window.isHotelAllowed === 'function' && !window.isHotelAllowed('generalLinks')) {
        return;
    }
    const tableContainer = document.getElementById('table-container');
    tableContainer.innerHTML = '';
    document.getElementById('hotel-title').textContent = 'Busqueda global';
    document.getElementById('subsection-title').textContent = `Resultados para "${query}"`;
    const wrapper = document.createElement('div');
    wrapper.className = 'table-container';
    const table = document.createElement('table');
    table.innerHTML = `
      <thead><tr><th>Hotel</th><th>Seccion</th><th>Detalle</th><th>Accion</th></tr></thead>
      <tbody>
      ${results.map((item, idx) => `
        <tr>
          <td data-label="Hotel">${escapeHtmlText(item.hotelName)}</td>
          <td data-label="Seccion">${escapeHtmlText(item.subsectionTitle)}</td>
          <td data-label="Detalle">${escapeHtmlText(item.sectionName)}</td>
          <td data-label="Accion"><button class="copy-btn" onclick="openSearchResult(${Number(idx)})">Abrir</button></td>
        </tr>
      `).join('') || '<tr><td colspan="4">Sin resultados</td></tr>'}
      </tbody>`;
    wrapper.appendChild(table);
    tableContainer.appendChild(wrapper);
    window.latestSearchResults = results;
    document.getElementById('empty-state').classList.add('hidden');
    document.getElementById('content').classList.remove('hidden');
}

function openSearchResult(index) {
    const item = window.latestSearchResults?.[index];
    if (!item) return;
    activeHighlightQuery = (document.getElementById('global-search')?.value || '').trim();
    showSubsection(item.hotelId, item.subsectionId);
}

function applyTextHighlight(rootElement, query) {
    if (!query) return;
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${safeQuery})`, 'ig');
    const walker = document.createTreeWalker(rootElement, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.nodeValue || !node.nodeValue.trim()) continue;
        if (node.parentElement && ['SCRIPT', 'STYLE', 'MARK'].includes(node.parentElement.tagName)) continue;
        textNodes.push(node);
    }
    textNodes.forEach((textNode) => {
        if (!regex.test(textNode.nodeValue)) return;
        regex.lastIndex = 0;
        const fragment = document.createDocumentFragment();
        const parts = textNode.nodeValue.split(regex);
        parts.forEach((part) => {
            if (!part) return;
            if (part.toLowerCase() === query.toLowerCase()) {
                const mark = document.createElement('mark');
                mark.className = 'search-highlight';
                mark.textContent = part;
                fragment.appendChild(mark);
            } else {
                fragment.appendChild(document.createTextNode(part));
            }
        });
        textNode.replaceWith(fragment);
    });
}

function refreshHighlightMatches() {
    highlightMatches = Array.from(document.querySelectorAll('.search-highlight'));
    if (!highlightMatches.length) {
        activeHighlightIndex = -1;
        return;
    }
    activeHighlightIndex = 0;
    setActiveHighlight();
}

function setActiveHighlight() {
    highlightMatches.forEach((node) => node.classList.remove('search-highlight-active'));
    if (activeHighlightIndex < 0 || activeHighlightIndex >= highlightMatches.length) return;
    const target = highlightMatches[activeHighlightIndex];
    target.classList.add('search-highlight-active');
    target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
}

function nextHighlightMatch() {
    if (!highlightMatches.length) {
        showCopyToast('No hay coincidencias abiertas');
        return;
    }
    activeHighlightIndex = (activeHighlightIndex + 1) % highlightMatches.length;
    setActiveHighlight();
}

function prevHighlightMatch() {
    if (!highlightMatches.length) {
        showCopyToast('No hay coincidencias abiertas');
        return;
    }
    activeHighlightIndex = (activeHighlightIndex - 1 + highlightMatches.length) % highlightMatches.length;
    setActiveHighlight();
}

function toggleHotel(hotelId) {
    if (typeof window.isHotelAllowed === 'function' && !window.isHotelAllowed(hotelId)) {
        return;
    }
    const subsections = document.getElementById(`subsections-${hotelId}`);
    const arrow = document.getElementById(`arrow-${hotelId}`);
    if (subsections) subsections.classList.toggle('show');
    if (arrow) arrow.classList.toggle('expanded');
}

function showSubsection(hotelId, subsectionId) {
    if (typeof window.isHotelAllowed === 'function' && !window.isHotelAllowed(hotelId)) {
        alert('No tenés permisos para ver esta propiedad. Solicitá acceso al administrador.');
        return;
    }
    const hotel = hotelsData[hotelId];
    const subsection = hotel.subsections[subsectionId];
    currentHotelId = hotelId;
    currentSubsectionId = subsectionId;

    document.getElementById('hotel-title').textContent = hotel.name;
    document.getElementById('subsection-title').textContent = subsection.title;

    const tableContainer = document.getElementById('table-container');
    tableContainer.innerHTML = '';

    const isMileniaMappingSubsection = hotelId === 'milenia' && subsectionId === 'mapping';
    const isBankDataSubsection = subsectionId === 'bankData';

    // Dibujar las tablas
    subsection.sections.forEach((section, sectionIndex) => {
        if (section.name) {
            const sectionTitle = document.createElement('div');
            sectionTitle.className = section.struck ? 'section-title bank-copy-struck' : 'section-title';
            sectionTitle.textContent = section.name;
            tableContainer.appendChild(sectionTitle);
        }

        if (isMileniaMappingSubsection) {
            renderMileniaMappingSection(section, tableContainer);
            return;
        }

        if (isBankDataSubsection) {
            renderBankDataSection(section, tableContainer);
            return;
        }

        if (section.customRender === 'cocherasIndependencia') {
            renderCocherasIndependenciaSection(section, tableContainer);
            return;
        }

        if (section.customRender === 'alarmaCodes') {
            renderAlarmaCodesSection(section, tableContainer);
            return;
        }

        if (section.customRender === 'masterDoorCodes') {
            renderMasterDoorCodesSection(section, tableContainer);
            return;
        }

        if (section.customRender === 'masterDoorNotes') {
            renderMasterDoorNotesSection(section, tableContainer);
            return;
        }

        if (section.customRender === 'accessLines') {
            renderAccessLinesSection(section, tableContainer);
            return;
        }

        const table = document.createElement('table');
        const thead = document.createElement('thead');
        const tbody = document.createElement('tbody');

        const headers = section.data[0] || [];
        section.data.forEach((row, index) => {
            const tr = document.createElement('tr');
            row.forEach((cell, colIndex) => {
                const element = index === 0 ? document.createElement('th') : document.createElement('td');
                if (index > 0) {
                    element.setAttribute('data-label', headers[colIndex] || '');
                }
                if (index > 0 && isPasswordColumnHeader(headers[colIndex])) {
                    const passwordKey = buildPasswordKey(hotelId, subsectionId, sectionIndex, index, colIndex);
                    const defaultPlain = getPlainCellValue(String(cell));
                    const editableCell = createEditablePasswordCell({
                        passwordKey,
                        hotelId,
                        hotelName: hotel.name,
                        subsectionId,
                        sectionName: section.name || subsection.title || '',
                        label: getPlainCellValue(String(row[0] || '')),
                        defaultValue: defaultPlain
                    });
                    element.appendChild(editableCell);
                } else if (index > 0 && shouldAddCopyButton(headers, String(cell), colIndex, index)) {
                    const plainValue = getPlainCellValue(String(cell));
                    const wrapper = document.createElement('div');
                    wrapper.className = 'cell-with-copy';
                    const contentSpan = document.createElement('span');
                    contentSpan.innerHTML = sanitizeHtmlCell(cell);
                    const copyButton = document.createElement('button');
                    copyButton.className = 'copy-btn';
                    copyButton.type = 'button';
                    copyButton.textContent = 'Copiar';
                    copyButton.addEventListener('click', () => copyCellValue(plainValue));
                    wrapper.appendChild(contentSpan);
                    wrapper.appendChild(copyButton);
                    element.appendChild(wrapper);
                } else {
                    element.innerHTML = sanitizeHtmlCell(cell);
                }
                tr.appendChild(element);
            });
            if (index === 0) {
                thead.appendChild(tr);
            } else {
                tbody.appendChild(tr);
            }
        });

        table.appendChild(thead);
        table.appendChild(tbody);

        const wrapper = document.createElement('div');
        wrapper.className = 'table-container';
        wrapper.appendChild(table);
        tableContainer.appendChild(wrapper);
        if (activeHighlightQuery) {
            applyTextHighlight(wrapper, activeHighlightQuery);
        }
    });
    if (activeHighlightQuery) {
        refreshHighlightMatches();
    } else {
        highlightMatches = [];
        activeHighlightIndex = -1;
    }

    // --- AQUÍ SE COLOCA EL FOOTER (Botón de descarga) ---
    if (subsection.footer) {
        const footerDiv = document.createElement('div');
        footerDiv.style.marginTop = "20px";
        footerDiv.style.textAlign = "center";
        footerDiv.innerHTML = sanitizeHtmlCell(subsection.footer);
        tableContainer.appendChild(footerDiv);
    }

    // Mostrar el contenido
    document.getElementById('empty-state').classList.add('hidden');
    document.getElementById('content').classList.remove('hidden');
} // <-- Esta llave cierra showSubsection correctamente


(function initHskSchedulesWidget() {
    const root = document.getElementById('hsk-schedules');
    const tabHostBtn = document.getElementById('schedule-tab-host-btn');
    const tabMucamaBtn = document.getElementById('schedule-tab-mucama-btn');
    const tabMantenimientoBtn = document.getElementById('schedule-tab-mantenimiento-btn');
    const closeBtn = document.getElementById('hsk-close-btn');
    const overlay = document.getElementById('hsk-overlay');
    const drawer = document.getElementById('hsk-drawer');
    const refreshBtn = document.getElementById('hsk-refresh-btn');
    const externalLink = document.getElementById('hsk-external-link');
    const navTabHost = document.getElementById('nav-tab-host');
    const navTabMucama = document.getElementById('nav-tab-mucama');
    const navTabMantenimiento = document.getElementById('nav-tab-mantenimiento');
    const iframeHost = document.getElementById('hsk-iframe-host');
    const iframeMucama = document.getElementById('hsk-iframe-mucama');
    const iframeMantenimiento = document.getElementById('hsk-iframe-mantenimiento');

    if (!root || !drawer) return;

    const urls = {
        host: {
            title: 'Horarios Host',
            edit: "https://docs.google.com/spreadsheets/d/1QCDz5184W8TaFTITb0bCv-aSSa357PQv/edit?gid=1765475441#gid=1765475441",
            preview: "https://docs.google.com/spreadsheets/d/1QCDz5184W8TaFTITb0bCv-aSSa357PQv/preview?gid=1765475441&rm=minimal"
        },
        mucama: {
            title: 'Horarios Mucama',
            edit: "https://docs.google.com/spreadsheets/d/1Naz_e6pRDPbjF7iq6O09ClBI-LaLbZDr/edit?gid=544861313#gid=544861313",
            preview: "https://docs.google.com/spreadsheets/d/1Naz_e6pRDPbjF7iq6O09ClBI-LaLbZDr/preview?gid=544861313&rm=minimal"
        },
        mantenimiento: {
            title: 'Horarios Mantenimiento',
            edit: "https://docs.google.com/spreadsheets/d/1_7xYw6VC32nWxUNE5LlbX7I9V7bZ62Lk/edit?gid=689127682#gid=689127682",
            preview: "https://docs.google.com/spreadsheets/d/1_7xYw6VC32nWxUNE5LlbX7I9V7bZ62Lk/preview?gid=689127682&rm=minimal"
        }
    };

    const iframes = {
        host: iframeHost,
        mucama: iframeMucama,
        mantenimiento: iframeMantenimiento
    };

    const navTabs = {
        host: navTabHost,
        mucama: navTabMucama,
        mantenimiento: navTabMantenimiento
    };

    let currentSchedule = 'host';

    function switchSchedule(type) {
        currentSchedule = type;

        // Alternar estados activos de pestañas
        Object.keys(navTabs).forEach((key) => {
            if (navTabs[key]) {
                navTabs[key].classList.toggle('is-active', key === type);
            }
        });

        // Alternar visualización y lazy loading de iframes
        Object.keys(iframes).forEach((key) => {
            const ifr = iframes[key];
            if (ifr) {
                if (key === type) {
                    ifr.style.display = 'block';
                    if (ifr.getAttribute('src') === 'about:blank') {
                        const src = ifr.getAttribute('data-src');
                        if (src) ifr.src = src;
                    }
                } else {
                    ifr.style.display = 'none';
                }
            }
        });

        if (externalLink && urls[type]) {
            externalLink.href = urls[type].edit;
            externalLink.title = `Abrir ${urls[type].title} en Google Sheets`;
        }
    }

    function setOpen(open, type) {
        root.classList.toggle('is-open', open);
        if (tabHostBtn) tabHostBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (tabMucamaBtn) tabMucamaBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (tabMantenimientoBtn) tabMantenimientoBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        drawer.hidden = !open;
        if (overlay) overlay.hidden = !open;

        if (open) {
            if (type) switchSchedule(type);
            else switchSchedule(currentSchedule);
        }
    }

    if (tabHostBtn) tabHostBtn.addEventListener('click', () => setOpen(true, 'host'));
    if (tabMucamaBtn) tabMucamaBtn.addEventListener('click', () => setOpen(true, 'mucama'));
    if (tabMantenimientoBtn) tabMantenimientoBtn.addEventListener('click', () => setOpen(true, 'mantenimiento'));

    if (navTabHost) navTabHost.addEventListener('click', () => switchSchedule('host'));
    if (navTabMucama) navTabMucama.addEventListener('click', () => switchSchedule('mucama'));
    if (navTabMantenimiento) navTabMantenimiento.addEventListener('click', () => switchSchedule('mantenimiento'));

    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    if (overlay) overlay.addEventListener('click', () => setOpen(false));

    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
            const activeIframe = iframes[currentSchedule];
            if (activeIframe) {
                const baseSrc = activeIframe.getAttribute('data-src') || activeIframe.src;
                activeIframe.src = baseSrc;
            }
        });
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && root.classList.contains('is-open')) {
            setOpen(false);
        }
    });
})();



// --- COTIZACIÓN USD BNA VENTA EN TIEMPO REAL ---
(function initBnaDollarRate() {
    const priceEl = document.getElementById('bna-dollar-price');
    const badgeEl = document.getElementById('bna-dollar-badge');
    const indicatorEl = document.getElementById('bna-live-indicator');
    if (!priceEl) return;

    const CACHE_KEY = 'ippa_usd_bna_rate';

    // Recuperar valor previo de caché si existe
    try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed && parsed.venta) {
                renderRate(parsed.venta, parsed.updatedAt);
            }
        }
    } catch (e) {}

    function renderRate(sellValue, updatedAt) {
        if (!sellValue) return;
        const formatted = new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: 'ARS',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(sellValue);

        priceEl.textContent = formatted;
        if (badgeEl) {
            const timeStr = updatedAt ? new Date(updatedAt).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }) : '';
            badgeEl.title = `Tipo de cambio Banco Nación (Venta): ${formatted}${timeStr ? ' • Actualizado: ' + timeStr : ''} (Clic para refrescar)`;
        }
    }

    async function fetchBnaRate() {
        if (indicatorEl) indicatorEl.style.opacity = '0.3';
        let sellPrice = null;
        let updateTimestamp = null;

        // Fuente 1: DolarApi (Oficial BNA)
        try {
            const res = await fetch('https://dolarapi.com/v1/dolares/oficial', { cache: 'no-cache' });
            if (res.ok) {
                const data = await res.json();
                if (data && (data.venta || data.value_sell)) {
                    sellPrice = data.venta || data.value_sell;
                    updateTimestamp = data.fechaActualizacion || new Date().toISOString();
                }
            }
        } catch (err) {
            console.warn('DolarApi no disponible, probando backup:', err);
        }

        // Fuente 2: Bluelytics (Backup)
        if (!sellPrice) {
            try {
                const resBackup = await fetch('https://api.bluelytics.com.ar/v2/latest', { cache: 'no-cache' });
                if (resBackup.ok) {
                    const data = await resBackup.json();
                    if (data?.oficial?.value_sell) {
                        sellPrice = data.oficial.value_sell;
                        updateTimestamp = data.last_update || new Date().toISOString();
                    }
                }
            } catch (err) {
                console.warn('Bluelytics backup no disponible:', err);
            }
        }

        if (sellPrice) {
            renderRate(sellPrice, updateTimestamp);
            try {
                localStorage.setItem(CACHE_KEY, JSON.stringify({
                    venta: sellPrice,
                    updatedAt: updateTimestamp
                }));
            } catch (e) {}
        } else if (priceEl.textContent === '$ ---') {
            priceEl.textContent = 'Consultando...';
        }

        if (indicatorEl) indicatorEl.style.opacity = '1';
    }

    // Primera carga inmediata
    fetchBnaRate();

    // Actualización periódica en tiempo real cada 3 minutos
    setInterval(fetchBnaRate, 3 * 60 * 1000);

    // Permitir clic manual para actualizar inmediatamente
    if (badgeEl) {
        badgeEl.style.cursor = 'pointer';
        badgeEl.addEventListener('click', () => {
            fetchBnaRate();
            if (typeof showCopyToast === 'function') {
                showCopyToast('Actualizando cotización BNA...');
            }
        });
    }
})();


// --- COTIZACIÓN USD OANDA (ARS) EN TIEMPO REAL ---
(function initOandaDollarRate() {
    const priceEl = document.getElementById('oanda-dollar-price');
    const badgeEl = document.getElementById('oanda-dollar-badge');
    const indicatorEl = document.getElementById('oanda-live-indicator');
    if (!priceEl) return;

    const CACHE_KEY = 'ippa_usd_oanda_rate';

    // Recuperar valor previo de caché si existe
    try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed && (parsed.rate || parsed.mid)) {
                renderRate(parsed.rate || parsed.mid, parsed.updatedAt);
            }
        }
    } catch (e) {}

    function renderRate(rateValue, updatedAt) {
        if (!rateValue) return;
        const num = parseFloat(rateValue);
        if (isNaN(num)) return;

        const formatted = new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: 'ARS',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(num);

        priceEl.textContent = formatted;
        if (badgeEl) {
            const timeStr = updatedAt ? new Date(updatedAt).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }) : '';
            badgeEl.title = `Tipo de cambio OANDA (USD a ARS): ${formatted}${timeStr ? ' • Actualizado: ' + timeStr : ''} (Clic para refrescar)`;
        }
    }

    async function fetchOandaRate() {
        if (indicatorEl) indicatorEl.style.opacity = '0.3';
        let oandaPrice = null;
        let updateTimestamp = null;

        // Fuente 1: API oficial OANDA Corporate FX Services (CORS habilitado)
        try {
            const res = await fetch('https://public-api.corporatefxservices.com/v1/daily?base=USD&quote=ARS', { cache: 'no-cache' });
            if (res.ok) {
                const data = await res.json();
                if (data?.rates?.avg_mid || data?.rates?.avg_bid) {
                    oandaPrice = data.rates.avg_mid || data.rates.avg_bid;
                    updateTimestamp = data.date ? new Date(data.date).toISOString() : new Date().toISOString();
                }
            }
        } catch (err) {
            console.warn('OANDA Corporate API no disponible, probando backup:', err);
        }

        // Fuente 2: Open Exchange Rate API (Backup global interbancario USD a ARS)
        if (!oandaPrice) {
            try {
                const resBackup = await fetch('https://open.er-api.com/v6/latest/USD', { cache: 'no-cache' });
                if (resBackup.ok) {
                    const data = await resBackup.json();
                    if (data?.rates?.ARS) {
                        oandaPrice = data.rates.ARS;
                        updateTimestamp = data.time_last_update_utc || new Date().toISOString();
                    }
                }
            } catch (err) {
                console.warn('Backup de tasa USD/ARS no disponible:', err);
            }
        }

        if (oandaPrice) {
            renderRate(oandaPrice, updateTimestamp);
            try {
                localStorage.setItem(CACHE_KEY, JSON.stringify({
                    rate: oandaPrice,
                    updatedAt: updateTimestamp
                }));
            } catch (e) {}
        } else if (priceEl.textContent === '$ ---') {
            priceEl.textContent = 'Consultando...';
        }

        if (indicatorEl) indicatorEl.style.opacity = '1';
    }

    // Primera carga inmediata
    fetchOandaRate();

    // Actualización periódica en tiempo real cada 5 minutos
    setInterval(fetchOandaRate, 5 * 60 * 1000);

    // Permitir clic manual para actualizar inmediatamente
    if (badgeEl) {
        badgeEl.style.cursor = 'pointer';
        badgeEl.addEventListener('click', () => {
            fetchOandaRate();
            if (typeof showCopyToast === 'function') {
                showCopyToast('Actualizando cotización OANDA...');
            }
        });
    }
})();


// --- PROTECCIÓN GLOBAL ANTI-PHISHING Y ANTI-TABNABBING EN ENLACES ---
document.addEventListener('click', (e) => {
    const link = e.target.closest && e.target.closest('a');
    if (!link) return;
    const href = (link.getAttribute('href') || '').trim();
    if (/^(javascript|data|vbscript):/i.test(href)) {
        e.preventDefault();
        return;
    }
    if (link.target === '_blank') {
        link.setAttribute('rel', 'noopener noreferrer');
        link.setAttribute('referrerpolicy', 'no-referrer');
    }
}, true);
