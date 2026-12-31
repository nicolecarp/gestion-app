/**
 * ============================================================================
 * AUDITORÍA Y DESCARGA MASIVA DE DOCUMENTOS — PORTAL ARCA CONTINENTAL
 * Basado exclusivamente en los 32 asegurados activos del SCTR ENERO 2027
 * (Constancia MAPFRE MP/2026/14561541 · Vigencia 01/01/2027 al 31/01/2027)
 * Empresa: GESTION Y CONTROL AMBIENTAL S.A.C. (RUC 20607122009)
 * ============================================================================
 * CÓMO USARLO:
 * 1. Ingresa a https://ecuador.arcacontal.com/contratista/personalTipoDoc.aspx
 * 2. Presiona F12 -> pestaña "Console" (Consola)
 * 3. Pega todo este script y presiona Enter.
 * ============================================================================
 */
(function () {
    'use strict';

    if (!location.hostname.includes('arcacontal.com')) {
        alert('⚠️ Abre primero el portal de Arca Continental (personalTipoDoc.aspx) e inicia sesión antes de pegar este script.');
        return;
    }

    // Vigencia de referencia: SCTR Enero 2027
    const REF_START = '2027-01-01';
    const REF_END = '2027-01-31';
    const STORAGE_SEDES_KEY = 'nicole_arca_sedes_sctr_2027_01';

    // Lista oficial de 32 trabajadores activos según SCTR Enero 2027 (los ex-empleados del portal se ignoran)
    const SCTR_ENERO_2027 = [
        // AREQUIPA (2)
        { dni: '45807040', nombre: 'ALVAREZ QUISPE DAVID', sede: 'AREQUIPA', puesto: 'Técnico Operario' },
        { dni: '76447943', nombre: 'CASAS LIPE ROSA STEFANY', sede: 'AREQUIPA', puesto: 'Supervisora' },
        // CUSCO (1)
        { dni: '70116357', nombre: 'ZARATE TINCO BRYAN ANACLETO', sede: 'CUSCO', puesto: 'Técnico Operario' },
        // IQUITOS (2)
        { dni: '72772695', nombre: 'ALVARADO YUMBATO LIZET BRENDA', sede: 'IQUITOS', puesto: 'Supervisora' },
        { dni: '72003713', nombre: 'GIL RIOS SEBASTIAN GONZALO', sede: 'IQUITOS', puesto: 'Técnico Operario' },
        // TRUJILLO (9)
        { dni: '71116248', nombre: 'CASTILLO ALVA SARITA GIANELA', sede: 'TRUJILLO', puesto: 'Prevencionista / Supervisora' },
        { dni: '44476589', nombre: 'LLONTOP BENITES ALEX JAVIER', sede: 'TRUJILLO', puesto: 'Técnico Operario' },
        { dni: '44011431', nombre: 'LLONTOP BENITES JULIO CESAR', sede: 'TRUJILLO', puesto: 'Técnico Operario' },
        { dni: '70758195', nombre: 'MONTOYA GONZALES ALEXIS GERMAN', sede: 'TRUJILLO', puesto: 'Técnico Operario' },
        { dni: '71510419', nombre: 'OBANDO MARTINEZ DIEGO JOSE', sede: 'TRUJILLO', puesto: 'Técnico Operario' },
        { dni: '74831033', nombre: 'PEREZ RODRIGUEZ JESUS MANUEL', sede: 'TRUJILLO', puesto: 'Técnico Operario' },
        { dni: '45727624', nombre: 'RAMÍREZ ARIZAGA GONZALO LEONARDO', sede: 'TRUJILLO', puesto: 'Supervisor / Técnico' },
        { dni: '75081873', nombre: 'ROMERO MEDINA MANUEL JEANPIERS', sede: 'TRUJILLO', puesto: 'Técnico Operario' },
        { dni: '70674814', nombre: 'SEMINARIO PINEDO FERNANDO ANDRE', sede: 'TRUJILLO', puesto: 'Técnico Operario' },
        // LIMA (18)
        { dni: '71135386', nombre: 'ALVARADO SOUZA MILAGROS TERESITA', sede: 'LIMA', puesto: 'Supervisora' },
        { dni: '48713571', nombre: 'ARIAS UGARTE IVAN', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '43978190', nombre: 'CAILLAHUA ANGELINO EDDY RAFAEL', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '29300109', nombre: 'CASAS CAJALA JUAN ALBERTO', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '41776728', nombre: 'DEL CASTILLO TTUPA ALAN CHRISTIAN', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '44339631', nombre: 'FLORES RIOS YOVANY PAUL', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '46032663', nombre: 'GORMAZ VASQUEZ RICHARD', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '42553107', nombre: 'HERRADA ROLDAN HENRY', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '76773426', nombre: 'LAGUNA ENCARNACIÓN SANDRO GONZALO', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '76510020', nombre: 'MEDINA OLIVA BRYAN RUBEN', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '72403804', nombre: 'MURRUGARRA VALDEZ MARCO ANTONIO', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '77059523', nombre: 'NARCISO CRUZ RONAL ISAIAS', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '70470863', nombre: 'NIMA YARLEQUE KENDY DANILA', sede: 'LIMA', puesto: 'Coordinadora Operaciones' },
        { dni: '60427665', nombre: 'PEREZ GAIS VIJAY DUNCAR', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '80242826', nombre: 'RÍOS GERMÁN DANY PAUL', sede: 'LIMA', puesto: 'Gerente General' },
        { dni: '44911709', nombre: 'SANTILLÁN IPUSHIMA PABLO', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '76275503', nombre: 'TORRES RIVAS ADRIANA BETSABE', sede: 'LIMA', puesto: 'Técnico Operario' },
        { dni: '47774594', nombre: 'VELA MOZOMBITE GEINER ENRIQUE', sede: 'LIMA', puesto: 'Técnico Operario' }
    ];

    const SEDES_ORDER = ['LIMA', 'TRUJILLO', 'IQUITOS', 'AREQUIPA', 'CUSCO'];

    // Documentos base obligatorios en Arca Continental Perú (idPais=3, subtipo=2)
    const CORE_DOCS = [
        { key: 'SCTR', label: 'SCTR', match: (d) => String(d.idTipoDoc) === '16' || /SCTR/i.test(d.documento) },
        { key: 'DNI', label: 'DNI / Identif.', match: (d) => String(d.idTipoDoc) === '1' || /Identificaci/i.test(d.documento) },
        { key: 'EMO', label: 'EMO', match: (d) => String(d.idTipoDoc) === '4' || /^EMO$/i.test((d.documento || '').trim()) },
        { key: 'RISST', label: 'Cargo RISST', match: (d) => String(d.idTipoDoc) === '2' || /RISST/i.test(d.documento) },
        { key: 'RECOM', label: 'Recom. Seg.', match: (d) => String(d.idTipoDoc) === '3' || /Recomendac/i.test(d.documento) },
        { key: 'DJ_CAP', label: 'DJ Cap. Int.', match: (d) => String(d.idTipoDoc) === '5' || /Declaraci.*capacitac/i.test(d.documento) }
    ];

    const EXTRA_DOCS = [
        { key: 'MATPEL', label: 'MATPEL', match: (d) => String(d.idTipoDoc) === '10' || /MATPEL/i.test(d.documento) },
        { key: 'INDUCCION', label: 'Inducción', match: (d) => /Inducci/i.test(d.documento) },
        { key: 'ALT_CERT', label: 'Altura Cert.', match: (d) => String(d.idTipoDoc) === '6' || /Altura.*certificaci/i.test(d.documento) },
        { key: 'ALT_MED', label: 'Altura Méd.', match: (d) => String(d.idTipoDoc) === '7' || /Altura.*Aptitud/i.test(d.documento) },
        { key: 'LOTO', label: 'Energía/LOTO', match: (d) => String(d.idTipoDoc) === '8' || /Energ.*ligrosa/i.test(d.documento) }
    ];

    // Cargar overrides de sede guardados por el usuario
    let savedSedes = {};
    try {
        savedSedes = JSON.parse(localStorage.getItem(STORAGE_SEDES_KEY) || '{}') || {};
    } catch (e) { savedSedes = {}; }

    const roster = SCTR_ENERO_2027.map((emp) => ({
        ...emp,
        sede: savedSedes[emp.dni] || emp.sede,
        inPortalDropdown: false,
        portalName: '',
        docs: [],
        overall: 'PENDING',
        issues: []
    }));

    // Detectar opciones en #cmbTrabajadores si estamos en personalTipoDoc.aspx
    const portalWorkersMap = {};
    document.querySelectorAll('#cmbTrabajadores option').forEach((opt) => {
        const val = (opt.value || '').trim();
        const txt = (opt.textContent || '').trim();
        if (val && val !== '0') portalWorkersMap[val] = txt;
    });
    const hasDropdownInfo = Object.keys(portalWorkersMap).length > 0;
    roster.forEach((emp) => {
        if (portalWorkersMap[emp.dni]) {
            emp.inPortalDropdown = true;
            emp.portalName = portalWorkersMap[emp.dni];
        }
    });

    // Resolver rutas del portal /contratista/
    const pathLower = location.pathname.toLowerCase();
    const idxContratista = pathLower.indexOf('/contratista/');
    const baseDir = idxContratista !== -1
        ? location.pathname.slice(0, idxContratista + '/contratista/'.length)
        : '/contratista/';
    const API_SELECT_URL = baseDir + 'personalTipoDoc.aspx/SP_tbContratistaTrabajadoresDocumentos_SELECT_Ruc';
    const DOWNLOAD_BASE_URL = baseDir + 'descargaFile.aspx';
    const RUC_EMPRESA = ((document.getElementById('spRuc') && document.getElementById('spRuc').textContent) || '20607122009').trim();

    function getBaseDataTablesParams() {
        try {
            if (window.jQuery && jQuery.fn && jQuery.fn.DataTable && jQuery.fn.DataTable.isDataTable('#example2')) {
                const raw = jQuery('#example2').DataTable().ajax.params();
                const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
                if (parsed && parsed.ClienteParameters) {
                    const cp = typeof parsed.ClienteParameters === 'string'
                        ? JSON.parse(parsed.ClienteParameters)
                        : parsed.ClienteParameters;
                    if (cp && Array.isArray(cp.columns)) return cp;
                }
            }
        } catch (e) {}

        const colNames = [null, null, 'id', 'cedula', 'nombre', 'idTipoDoc', 'documento', 'fechaDocumento', 'fechaValida', 'statusDoc', 'fechaIn', 'usuarioIn', 'ruc'];
        return {
            draw: 1,
            columns: colNames.map((c) => ({
                data: c,
                name: '',
                searchable: true,
                orderable: true,
                search: { value: '', regex: false }
            })),
            order: [{ column: 0, dir: 'asc' }],
            start: 0,
            length: 100,
            search: { value: '', regex: false }
        };
    }

    let drawCounter = 10;
    async function fetchWorkerDocs(dni) {
        const baseDt = getBaseDataTablesParams();
        const collected = [];
        let start = 0;
        const pageSize = 100;

        for (let page = 0; page < 15; page++) {
            const dtParms = JSON.parse(JSON.stringify(baseDt));
            dtParms.draw = ++drawCounter;
            dtParms.start = start;
            dtParms.length = pageSize;
            dtParms.search = { value: '', regex: false };

            const obj1 = {
                ruc: RUC_EMPRESA,
                subtipo: '2',
                idPais: '3',
                id: '0',
                cedula: dni,
                nombre: ''
            };

            const resp = await fetch(API_SELECT_URL, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json; charset=utf-8' },
                body: JSON.stringify({
                    ClienteParameters: JSON.stringify(dtParms),
                    parametrosCosnulta: JSON.stringify(obj1)
                })
            });

            if (!resp.ok) {
                throw new Error('HTTP ' + resp.status + ' al consultar DNI ' + dni);
            }

            const rawJson = await resp.json();
            const dPayload = typeof rawJson.d === 'string' ? JSON.parse(rawJson.d) : (rawJson.d || rawJson);
            const rows = Array.isArray(dPayload) ? dPayload : (dPayload.data || []);
            const totalRecords = Number(dPayload.recordsFiltered ?? dPayload.recordsTotal ?? rows.length);

            for (const r of rows) {
                collected.push(r);
            }

            start += rows.length;
            if (rows.length === 0 || start >= totalRecords) break;
        }

        const normTarget = String(dni).trim().replace(/^0+/, '');
        // Deduplicar por id y asegurar match exacto de cédula/DNI
        const seenIds = new Set();
        return collected.filter((r) => {
            const rCed = String(r.cedula || '').trim().replace(/^0+/, '');
            const rId = String(r.id || '');
            if (rCed !== normTarget) return false;
            if (rId && seenIds.has(rId)) return false;
            if (rId) seenIds.add(rId);
            return true;
        });
    }

    function evaluateDocument(doc) {
        const statusUpper = String(doc.statusDoc || '').trim().toUpperCase();
        const fIni = String(doc.fechaDocumento || '').trim().slice(0, 10);
        const fFin = String(doc.fechaValida || '').trim().slice(0, 10);
        const isDownloadable = !/Inducci/i.test(String(doc.documento || ''));

        let state = 'AL_DIA';
        let stateLabel = 'AL DÍA';

        if (statusUpper === 'VENCIDO' || statusUpper === 'RECHAZADO' || statusUpper === 'ANULADO' || (fFin && fFin < REF_START)) {
            state = 'VENCIDO';
            stateLabel = statusUpper === 'RECHAZADO' ? 'RECHAZADO' : 'VENCIDO';
        } else if (statusUpper && !['APROBADO', 'VIGENTE', 'ACTIVO'].includes(statusUpper)) {
            state = 'PENDIENTE';
            stateLabel = statusUpper;
        } else if (fFin && fFin >= REF_START && fFin < REF_END) {
            state = 'POR_VENCER';
            stateLabel = 'VENCE EN ENERO';
        } else {
            state = 'AL_DIA';
            stateLabel = 'AL DÍA';
        }

        return {
            id: String(doc.id || '').trim(),
            cedula: String(doc.cedula || '').trim(),
            nombrePortal: String(doc.nombre || '').trim(),
            idTipoDoc: String(doc.idTipoDoc || '').trim(),
            documento: String(doc.documento || '').trim(),
            fechaDocumento: fIni,
            fechaValida: fFin,
            statusDoc: statusUpper || '-',
            fechaIn: String(doc.fechaIn || '').trim(),
            usuarioIn: String(doc.usuarioIn || '').trim(),
            isDownloadable,
            evalState: state,
            evalLabel: stateLabel
        };
    }

    function pickBestDocForSlot(docs, matcher) {
        const matches = docs.filter(matcher);
        if (!matches.length) return null;
        return matches.slice().sort((a, b) => String(b.fechaValida || '').localeCompare(String(a.fechaValida || '')))[0];
    }

    function evaluateEmployee(emp) {
        if (emp.docs.length === 0) {
            emp.overall = 'SIN_REGISTRO';
            emp.issues = [hasDropdownInfo && !emp.inPortalDropdown ? 'No creado aún en portal Arca' : 'Sin documentos cargados en portal'];
            return;
        }

        const issues = [];
        let hasExpiredOrMissing = false;
        let hasWarning = false;

        // Revisar documentos cargados
        for (const d of emp.docs) {
            if (d.evalState === 'VENCIDO') {
                hasExpiredOrMissing = true;
                issues.push(`${d.documento} vencido (${d.fechaValida || d.statusDoc})`);
            } else if (d.evalState === 'PENDIENTE') {
                hasWarning = true;
                issues.push(`${d.documento} en estado ${d.statusDoc}`);
            } else if (d.evalState === 'POR_VENCER') {
                hasWarning = true;
                issues.push(`${d.documento} vence el ${d.fechaValida}`);
            }
        }

        // Revisar si falta alguno de los 6 documentos base universales
        for (const slot of CORE_DOCS) {
            const found = pickBestDocForSlot(emp.docs, slot.match);
            if (!found) {
                hasExpiredOrMissing = true;
                issues.push(`Falta ${slot.label}`);
            }
        }

        emp.issues = issues;
        if (hasExpiredOrMissing) emp.overall = 'OBSERVADO';
        else if (hasWarning) emp.overall = 'POR_VENCER';
        else emp.overall = 'AL_DIA';
    }

    function getSortedRoster() {
        return roster.slice().sort((a, b) => {
            const sa = SEDES_ORDER.indexOf(a.sede);
            const sb = SEDES_ORDER.indexOf(b.sede);
            const oa = sa === -1 ? 99 : sa;
            const ob = sb === -1 ? 99 : sb;
            if (oa !== ob) return oa - ob;
            return a.nombre.localeCompare(b.nombre, 'es');
        });
    }

    // =========================================================================
    // REPARACIÓN DE PDF (Arca Continental pega HTML después de %%EOF) + ZIP
    // =========================================================================
    function cleanArcaFileBytes(u8) {
        if (!u8 || u8.length < 16) return { valid: false, ext: 'bin', data: u8, reason: 'Archivo vacío' };

        // Detectar encabezado %PDF en los primeros 64 bytes
        let pdfStart = -1;
        const scanStartLimit = Math.min(64, u8.length - 4);
        for (let i = 0; i <= scanStartLimit; i++) {
            if (u8[i] === 0x25 && u8[i + 1] === 0x50 && u8[i + 2] === 0x44 && u8[i + 3] === 0x46) {
                pdfStart = i;
                break;
            }
        }

        if (pdfStart !== -1) {
            // Buscar el último %%EOF para recortar el HTML basura que ASP.NET agrega al final
            let eofPos = -1;
            for (let i = u8.length - 5; i >= pdfStart; i--) {
                if (u8[i] === 0x25 && u8[i + 1] === 0x25 && u8[i + 2] === 0x45 && u8[i + 3] === 0x4F && u8[i + 4] === 0x46) {
                    eofPos = i;
                    break;
                }
            }
            const cleanPdf = eofPos !== -1 ? u8.slice(pdfStart, eofPos + 5) : u8.slice(pdfStart);
            return { valid: true, ext: 'pdf', data: cleanPdf };
        }

        // PNG
        if (u8[0] === 0x89 && u8[1] === 0x50 && u8[2] === 0x4E && u8[3] === 0x47) {
            return { valid: true, ext: 'png', data: u8 };
        }
        // JPG
        if (u8[0] === 0xFF && u8[1] === 0xD8 && u8[2] === 0xFF) {
            return { valid: true, ext: 'jpg', data: u8 };
        }

        // Verificar si devolvió HTML puro (sin archivo en BD)
        const headTxt = new TextDecoder('utf-8', { fatal: false }).decode(u8.slice(0, 200)).trim().toLowerCase();
        if (headTxt.startsWith('<!doctype') || headTxt.startsWith('<html') || headTxt.includes('<body')) {
            return { valid: false, ext: 'html', data: u8, reason: 'Sin PDF adjunto en servidor' };
        }

        return { valid: true, ext: 'pdf', data: u8 };
    }

    // Generador ZIP (STORE / sin compresión extra, UTF-8 nativo, 0 dependencias externas)
    const CRC_TABLE = (function () {
        const t = new Uint32Array(256);
        for (let n = 0; n < 256; n++) {
            let c = n;
            for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
            t[n] = c >>> 0;
        }
        return t;
    })();

    function crc32(u8) {
        let c = 0xFFFFFFFF;
        for (let i = 0; i < u8.length; i++) {
            c = CRC_TABLE[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
        }
        return (c ^ 0xFFFFFFFF) >>> 0;
    }

    function buildZipBlob(files) {
        // files: Array<{ path: string, data: Uint8Array }>
        const enc = new TextEncoder();
        const localParts = [];
        const centralParts = [];
        let offset = 0;

        const now = new Date();
        const dosTime = ((now.getHours() & 0x1F) << 11) | ((now.getMinutes() & 0x3F) << 5) | ((now.getSeconds() >> 1) & 0x1F);
        const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7F) << 9) | (((now.getMonth() + 1) & 0x0F) << 5) | (now.getDate() & 0x1F);

        for (const f of files) {
            const nameBytes = enc.encode(f.path);
            const data = f.data instanceof Uint8Array ? f.data : enc.encode(String(f.data));
            const crc = crc32(data);
            const size = data.length;

            // Local file header (30 bytes + name)
            const lh = new Uint8Array(30 + nameBytes.length);
            const lhv = new DataView(lh.buffer);
            lhv.setUint32(0, 0x04034b50, true);
            lhv.setUint16(4, 20, true);
            lhv.setUint16(6, 0x0800, true); // UTF-8 filename flag
            lhv.setUint16(8, 0, true);      // STORE
            lhv.setUint16(10, dosTime, true);
            lhv.setUint16(12, dosDate, true);
            lhv.setUint32(14, crc, true);
            lhv.setUint32(18, size, true);
            lhv.setUint32(22, size, true);
            lhv.setUint16(26, nameBytes.length, true);
            lhv.setUint16(28, 0, true);
            lh.set(nameBytes, 30);

            // Central directory header (46 bytes + name)
            const ch = new Uint8Array(46 + nameBytes.length);
            const chv = new DataView(ch.buffer);
            chv.setUint32(0, 0x02014b50, true);
            chv.setUint16(4, 20, true);
            chv.setUint16(6, 20, true);
            chv.setUint16(8, 0x0800, true); // UTF-8
            chv.setUint16(10, 0, true);     // STORE
            chv.setUint16(12, dosTime, true);
            chv.setUint16(14, dosDate, true);
            chv.setUint32(16, crc, true);
            chv.setUint32(20, size, true);
            chv.setUint32(24, size, true);
            chv.setUint16(28, nameBytes.length, true);
            chv.setUint16(30, 0, true);
            chv.setUint16(32, 0, true);
            chv.setUint16(34, 0, true);
            chv.setUint16(36, 0, true);
            chv.setUint32(38, 0, true);
            chv.setUint32(42, offset, true);
            ch.set(nameBytes, 46);

            localParts.push(lh, data);
            centralParts.push(ch);
            offset += lh.length + size;
        }

        let cdSize = 0;
        for (const c of centralParts) cdSize += c.length;

        const eocd = new Uint8Array(22);
        const eocdv = new DataView(eocd.buffer);
        eocdv.setUint32(0, 0x06054b50, true);
        eocdv.setUint16(4, 0, true);
        eocdv.setUint16(6, 0, true);
        eocdv.setUint16(8, files.length, true);
        eocdv.setUint16(10, files.length, true);
        eocdv.setUint32(12, cdSize, true);
        eocdv.setUint32(16, offset, true);
        eocdv.setUint16(20, 0, true);

        return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
    }

    function safeFilePart(str) {
        return String(str || '')
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-zA-Z0-9._-]+/g, '_')
            .replace(/^_+|_+$/g, '');
    }

    function escHtml(s) {
        return String(s ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // =========================================================================
    // GENERACIÓN DE EXCEL (.XLS MULTIPESTAÑA HTML) Y CSV
    // =========================================================================
    function buildExcelHtmlContent() {
        const sorted = getSortedRoster();
        const allSlots = [...CORE_DOCS, ...EXTRA_DOCS];

        let detailRowsHtml = '';
        for (const emp of sorted) {
            if (!emp.docs.length) {
                detailRowsHtml += `<tr>
                    <td>${escHtml(emp.sede)}</td>
                    <td style="mso-number-format:'\\@'">${escHtml(emp.dni)}</td>
                    <td>${escHtml(emp.nombre)}</td>
                    <td>${escHtml(emp.puesto)}</td>
                    <td>SIN DOCUMENTOS EN PORTAL</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td style="background:#fee2e2;color:#991b1b;font-weight:bold">SIN REGISTRO</td>
                </tr>`;
            } else {
                const docsSorted = emp.docs.slice().sort((a, b) => a.documento.localeCompare(b.documento, 'es'));
                for (const d of docsSorted) {
                    const bg = d.evalState === 'AL_DIA' ? '#dcfce7' : d.evalState === 'VENCIDO' ? '#fee2e2' : '#fef3c7';
                    const fg = d.evalState === 'AL_DIA' ? '#166534' : d.evalState === 'VENCIDO' ? '#991b1b' : '#92400e';
                    detailRowsHtml += `<tr>
                        <td>${escHtml(emp.sede)}</td>
                        <td style="mso-number-format:'\\@'">${escHtml(emp.dni)}</td>
                        <td>${escHtml(emp.nombre)}</td>
                        <td>${escHtml(emp.puesto)}</td>
                        <td>${escHtml(d.documento)}</td>
                        <td>${escHtml(d.fechaDocumento)}</td>
                        <td>${escHtml(d.fechaValida)}</td>
                        <td>${escHtml(d.statusDoc)}</td>
                        <td style="background:${bg};color:${fg};font-weight:bold">${escHtml(d.evalLabel)}</td>
                    </tr>`;
                }
            }
        }

        let matrixRowsHtml = '';
        for (const emp of sorted) {
            const cells = allSlots.map((slot) => {
                const d = pickBestDocForSlot(emp.docs, slot.match);
                if (!d) {
                    const isCore = CORE_DOCS.some((c) => c.key === slot.key);
                    return isCore
                        ? `<td style="background:#fee2e2;color:#991b1b;text-align:center">FALTA</td>`
                        : `<td style="color:#94a3b8;text-align:center">-</td>`;
                }
                const bg = d.evalState === 'AL_DIA' ? '#dcfce7' : d.evalState === 'VENCIDO' ? '#fee2e2' : '#fef3c7';
                const fg = d.evalState === 'AL_DIA' ? '#166534' : d.evalState === 'VENCIDO' ? '#991b1b' : '#92400e';
                return `<td style="background:${bg};color:${fg};text-align:center;font-size:11px"><b>${escHtml(d.fechaValida)}</b><br>(${escHtml(d.evalLabel)})</td>`;
            }).join('');

            const ovBg = emp.overall === 'AL_DIA' ? '#dcfce7' : emp.overall === 'POR_VENCER' ? '#fef3c7' : '#fee2e2';
            const ovFg = emp.overall === 'AL_DIA' ? '#166534' : emp.overall === 'POR_VENCER' ? '#92400e' : '#991b1b';

            matrixRowsHtml += `<tr>
                <td><b>${escHtml(emp.sede)}</b></td>
                <td style="mso-number-format:'\\@'">${escHtml(emp.dni)}</td>
                <td><b>${escHtml(emp.nombre)}</b></td>
                ${cells}
                <td style="background:${ovBg};color:${ovFg};font-weight:bold">${escHtml(emp.overall)}</td>
                <td>${escHtml(emp.issues.join(' | ') || 'Todo al día')}</td>
            </tr>`;
        }

        return `<!DOCTYPE html><html><head><meta charset="UTF-8">
        <style>
            table { border-collapse: collapse; font-family: Calibri, Arial, sans-serif; font-size: 12px; }
            th { background: #1e293b; color: #ffffff; font-weight: bold; padding: 6px 10px; border: 1px solid #cbd5e1; }
            td { padding: 5px 8px; border: 1px solid #cbd5e1; vertical-align: middle; }
            h3 { font-family: Calibri, Arial, sans-serif; color: #0f172a; }
        </style></head><body>
        <h3>1. MATRIZ RESUMEN POR SEDE Y TRABAJADOR — SCTR ENERO 2027 (32 ASEGURADOS)</h3>
        <table>
            <thead>
                <tr>
                    <th>SEDE</th><th>DNI</th><th>TRABAJADOR</th>
                    ${allSlots.map((s) => `<th>${escHtml(s.label)}<br>(Vencimiento)</th>`).join('')}
                    <th>ESTADO GENERAL</th><th>OBSERVACIONES</th>
                </tr>
            </thead>
            <tbody>${matrixRowsHtml}</tbody>
        </table>
        <br><br>
        <h3>2. DETALLE COMPLETO DE DOCUMENTOS (FECHAS DE VALIDEZ Y VENCIMIENTO POR SEDE)</h3>
        <table>
            <thead>
                <tr>
                    <th>SEDE</th><th>DNI</th><th>TRABAJADOR</th><th>PUESTO</th>
                    <th>DOCUMENTO</th><th>FECHA INICIO / EMISIÓN</th><th>FECHA VALIDEZ / VENCIMIENTO</th>
                    <th>STATUS PORTAL</th><th>VIGENCIA ENERO 2027</th>
                </tr>
            </thead>
            <tbody>${detailRowsHtml}</tbody>
        </table>
        </body></html>`;
    }

    function buildCsvContent() {
        const sorted = getSortedRoster();
        const lines = [['SEDE', 'DNI', 'TRABAJADOR', 'PUESTO', 'ID_DOC_PORTAL', 'TIPO_DOCUMENTO', 'FECHA_EMISION_VALIDEZ', 'FECHA_VENCIMIENTO', 'STATUS_PORTAL', 'ESTADO_ENERO_2027'].join(';')];
        for (const emp of sorted) {
            if (!emp.docs.length) {
                lines.push([emp.sede, emp.dni, emp.nombre, emp.puesto, '', 'SIN DOCUMENTOS EN PORTAL', '', '', '', 'SIN_REGISTRO'].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';'));
            } else {
                for (const d of emp.docs.slice().sort((a, b) => a.documento.localeCompare(b.documento, 'es'))) {
                    lines.push([
                        emp.sede, emp.dni, emp.nombre, emp.puesto, d.id,
                        d.documento, d.fechaDocumento, d.fechaValida, d.statusDoc, d.evalLabel
                    ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';'));
                }
            }
        }
        return '\uFEFF' + lines.join('\r\n');
    }

    function triggerBlobDownload(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 10000);
    }

    // =========================================================================
    // UI INTERACTIVA FLOTANTE EN EL PORTAL ARCA CONTINENTAL
    // =========================================================================
    const existingOverlay = document.getElementById('nicoleArcaAuditOverlay');
    if (existingOverlay) existingOverlay.remove();

    const overlay = document.createElement('div');
    overlay.id = 'nicoleArcaAuditOverlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.82);z-index:2147483640;display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#f8fafc;backdrop-filter:blur(3px)';

    overlay.innerHTML = `
        <div style="background:#0f172a;border:1px solid #334155;border-radius:14px;width:min(1440px,98vw);height:92vh;display:flex;flex-direction:column;box-shadow:0 25px 60px rgba(0,0,0,0.65);overflow:hidden">
            <!-- Header -->
            <div style="padding:14px 18px;background:#1e293b;border-bottom:1px solid #334155;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                <div>
                    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                        <span style="font-size:17px;font-weight:800;color:#f8fafc">🛡️ Auditoría y Respaldo Documental — SCTR Enero 2027 (32 Empleados Activos)</span>
                        <span style="background:#065f46;color:#a7f3d0;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px">Ex-empleados ignorados automáticamente</span>
                    </div>
                    <div id="naaStatusText" style="font-size:12.5px;color:#94a3b8;margin-top:3px">Iniciando consulta en el portal Arca Continental...</div>
                </div>
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                    <button id="naaBtnExcel" disabled style="background:#059669;color:#fff;border:none;border-radius:8px;padding:7px 12px;font-size:12.5px;font-weight:700;cursor:pointer;opacity:0.5">📊 Descargar Excel (.xls)</button>
                    <button id="naaBtnCsv" disabled style="background:#0284c7;color:#fff;border:none;border-radius:8px;padding:7px 12px;font-size:12.5px;font-weight:700;cursor:pointer;opacity:0.5">📄 CSV</button>
                    <button id="naaBtnZipAll" disabled style="background:#7c3aed;color:#fff;border:none;border-radius:8px;padding:7px 13px;font-size:12.5px;font-weight:700;cursor:pointer;opacity:0.5">📦 Descargar PDFs en .ZIP</button>
                    <button id="naaBtnFolder" disabled style="background:#d97706;color:#fff;border:none;border-radius:8px;padding:7px 12px;font-size:12.5px;font-weight:700;cursor:pointer;opacity:0.5" title="Guarda los PDFs directamente en una carpeta de tu PC ordenados por Sede y Empleado">📁 Guardar en Carpeta</button>
                    <button id="naaBtnCopyErp" disabled style="background:#334155;color:#e2e8f0;border:1px solid #475569;border-radius:8px;padding:7px 11px;font-size:12px;font-weight:600;cursor:pointer;opacity:0.5" title="Copia el reporte JSON para pegarlo en Nicole ERP y actualizar tu semáforo">🔄 Copiar para ERP</button>
                    <button id="naaBtnClose" style="background:transparent;color:#94a3b8;border:1px solid #475569;border-radius:8px;padding:6px 11px;font-size:14px;cursor:pointer">✕</button>
                </div>
            </div>

            <!-- Barra de progreso -->
            <div id="naaProgressWrap" style="background:#020617;padding:8px 18px;border-bottom:1px solid #1e293b">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#cbd5e1;margin-bottom:5px">
                    <span id="naaProgressLabel">Preparando...</span>
                    <div style="display:flex;gap:10px;align-items:center">
                        <span id="naaProgressPct" style="font-family:monospace;font-weight:700">0%</span>
                        <button id="naaBtnCancelDl" style="display:none;background:#dc2626;color:#fff;border:none;border-radius:5px;padding:2px 8px;font-size:11px;cursor:pointer">Cancelar descarga</button>
                    </div>
                </div>
                <div style="width:100%;height:7px;background:#1e293b;border-radius:999px;overflow:hidden">
                    <div id="naaProgressBar" style="width:0%;height:100%;background:linear-gradient(90deg,#10b981,#3b82f6);transition:width 0.15s"></div>
                </div>
            </div>

            <!-- KPIs y Filtros -->
            <div style="padding:10px 18px;background:#0f172a;border-bottom:1px solid #1e293b;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                <div id="naaKpis" style="display:flex;gap:8px;flex-wrap:wrap;font-size:12px"></div>
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                    <div style="display:inline-flex;background:#1e293b;border-radius:8px;padding:2px;border:1px solid #334155">
                        <button id="naaTabMatrix" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:5px 11px;font-size:12px;font-weight:700;cursor:pointer">🧩 Matriz por Empleado</button>
                        <button id="naaTabDetail" style="background:transparent;color:#cbd5e1;border:none;border-radius:6px;padding:5px 11px;font-size:12px;font-weight:600;cursor:pointer">📋 Tabla Detallada (Fechas)</button>
                    </div>
                    <select id="naaFilterSede" style="background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:7px;padding:5px 9px;font-size:12px">
                        <option value="TODAS">Sede: TODAS (32)</option>
                        ${SEDES_ORDER.map((s) => `<option value="${s}">${s}</option>`).join('')}
                    </select>
                    <select id="naaFilterState" style="background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:7px;padding:5px 9px;font-size:12px">
                        <option value="TODOS">Estado: Todos</option>
                        <option value="CON_PROBLEMAS">🔴 Con vencidos / faltantes / sin registro</option>
                        <option value="AL_DIA">🟢 Solo 100% al día</option>
                    </select>
                    <select id="naaDlScope" style="background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:7px;padding:5px 9px;font-size:12px" title="Qué archivos incluir al descargar el ZIP o Carpeta">
                        <option value="ALL">Descarga: Todos los PDFs</option>
                        <option value="VALID_ONLY">Descarga: Solo vigentes / al día</option>
                    </select>
                    <input id="naaSearch" type="text" placeholder="Buscar nombre o DNI..." style="background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:7px;padding:5px 10px;font-size:12px;width:185px">
                </div>
            </div>

            <!-- Contenedor Tabla -->
            <div id="naaTableContainer" style="flex:1;overflow:auto;padding:12px 18px"></div>
        </div>
    `;
    document.body.appendChild(overlay);

    const ui = {
        statusText: document.getElementById('naaStatusText'),
        progWrap: document.getElementById('naaProgressWrap'),
        progLabel: document.getElementById('naaProgressLabel'),
        progPct: document.getElementById('naaProgressPct'),
        progBar: document.getElementById('naaProgressBar'),
        btnCancelDl: document.getElementById('naaBtnCancelDl'),
        kpis: document.getElementById('naaKpis'),
        tableWrap: document.getElementById('naaTableContainer'),
        tabMatrix: document.getElementById('naaTabMatrix'),
        tabDetail: document.getElementById('naaTabDetail'),
        filterSede: document.getElementById('naaFilterSede'),
        filterState: document.getElementById('naaFilterState'),
        dlScope: document.getElementById('naaDlScope'),
        search: document.getElementById('naaSearch'),
        btnExcel: document.getElementById('naaBtnExcel'),
        btnCsv: document.getElementById('naaBtnCsv'),
        btnZipAll: document.getElementById('naaBtnZipAll'),
        btnFolder: document.getElementById('naaBtnFolder'),
        btnCopyErp: document.getElementById('naaBtnCopyErp'),
        btnClose: document.getElementById('naaBtnClose')
    };

    let currentView = 'matrix'; // 'matrix' | 'detail'
    let cancelDownloadRequested = false;

    ui.btnClose.addEventListener('click', () => {
        cancelDownloadRequested = true;
        overlay.remove();
    });

    ui.tabMatrix.addEventListener('click', () => {
        currentView = 'matrix';
        ui.tabMatrix.style.background = '#3b82f6';
        ui.tabMatrix.style.color = '#fff';
        ui.tabDetail.style.background = 'transparent';
        ui.tabDetail.style.color = '#cbd5e1';
        renderTables();
    });

    ui.tabDetail.addEventListener('click', () => {
        currentView = 'detail';
        ui.tabDetail.style.background = '#3b82f6';
        ui.tabDetail.style.color = '#fff';
        ui.tabMatrix.style.background = 'transparent';
        ui.tabMatrix.style.color = '#cbd5e1';
        renderTables();
    });

    ui.filterSede.addEventListener('change', renderTables);
    ui.filterState.addEventListener('change', renderTables);
    ui.search.addEventListener('input', renderTables);

    function setProgress(pct, text) {
        const clamped = Math.max(0, Math.min(100, Math.round(pct)));
        ui.progBar.style.width = clamped + '%';
        ui.progPct.textContent = clamped + '%';
        ui.progLabel.textContent = text;
    }

    function renderKpis() {
        const total = roster.length;
        const okCount = roster.filter((e) => e.overall === 'AL_DIA').length;
        const warnCount = roster.filter((e) => e.overall === 'POR_VENCER').length;
        const obsCount = roster.filter((e) => e.overall === 'OBSERVADO').length;
        const noRegCount = roster.filter((e) => e.overall === 'SIN_REGISTRO').length;
        const totalDocs = roster.reduce((acc, e) => acc + e.docs.length, 0);
        const expiredDocs = roster.reduce((acc, e) => acc + e.docs.filter((d) => d.evalState === 'VENCIDO').length, 0);

        const pill = (bg, border, color, txt) =>
            `<span style="background:${bg};border:1px solid ${border};color:${color};padding:4px 10px;border-radius:8px;font-weight:700">${txt}</span>`;

        ui.kpis.innerHTML = [
            pill('#1e293b', '#334155', '#f8fafc', `👷 Planilla SCTR Enero: ${total}`),
            pill('#052e16', '#166534', '#86efac', `🟢 Al día: ${okCount}`),
            warnCount ? pill('#451a03', '#b45309', '#fde68a', `🟡 Vencen en Enero / Pend.: ${warnCount}`) : '',
            pill('#450a0a', '#991b1b', '#fca5a5', `🔴 Con docs vencidos/faltantes: ${obsCount}`),
            noRegCount ? pill('#1e293b', '#475569', '#cbd5e1', `⚪ Sin registro en portal: ${noRegCount}`) : '',
            pill('#172554', '#1d4ed8', '#93c5fd', `📄 Total docs encontrados: ${totalDocs} (${expiredDocs} vencidos)`)
        ].join('');
    }

    function getFilteredRoster() {
        const sedeF = ui.filterSede.value;
        const stateF = ui.filterState.value;
        const q = ui.search.value.trim().toLowerCase();

        return getSortedRoster().filter((emp) => {
            if (sedeF !== 'TODAS' && emp.sede !== sedeF) return false;
            if (stateF === 'AL_DIA' && emp.overall !== 'AL_DIA') return false;
            if (stateF === 'CON_PROBLEMAS' && emp.overall === 'AL_DIA') return false;
            if (q && !emp.nombre.toLowerCase().includes(q) && !emp.dni.includes(q) && !emp.sede.toLowerCase().includes(q)) return false;
            return true;
        });
    }

    function stateBadgeHtml(state, label, sub) {
        let bg = '#052e16', fg = '#86efac', bd = '#166534';
        if (state === 'VENCIDO' || state === 'OBSERVADO') {
            bg = '#450a0a'; fg = '#fca5a5'; bd = '#991b1b';
        } else if (state === 'POR_VENCER' || state === 'PENDIENTE') {
            bg = '#451a03'; fg = '#fde68a'; bd = '#b45309';
        } else if (state === 'SIN_REGISTRO') {
            bg = '#1e293b'; fg = '#94a3b8'; bd = '#475569';
        }
        return `<div style="display:inline-block;background:${bg};color:${fg};border:1px solid ${bd};border-radius:6px;padding:2px 7px;font-size:11px;font-weight:700;line-height:1.25">
            ${escHtml(label)}${sub ? `<div style="font-weight:500;font-size:10px;opacity:0.9">${escHtml(sub)}</div>` : ''}
        </div>`;
    }

    function renderTables() {
        const list = getFilteredRoster();
        if (!list.length) {
            ui.tableWrap.innerHTML = `<div style="padding:40px;text-align:center;color:#94a3b8">No hay empleados que coincidan con el filtro actual.</div>`;
            return;
        }

        if (currentView === 'matrix') {
            const allSlots = [...CORE_DOCS, ...EXTRA_DOCS];
            let html = `<table style="width:100%;border-collapse:collapse;font-size:11.5px;color:#e2e8f0">
                <thead>
                    <tr style="background:#1e293b;position:sticky;top:0;z-index:2">
                        <th style="padding:8px;border:1px solid #334155;text-align:left">SEDE</th>
                        <th style="padding:8px;border:1px solid #334155;text-align:left">DNI</th>
                        <th style="padding:8px;border:1px solid #334155;text-align:left">TRABAJADOR (SCTR ENERO)</th>
                        ${allSlots.map((s) => `<th style="padding:8px 5px;border:1px solid #334155;text-align:center">${escHtml(s.label)}</th>`).join('')}
                        <th style="padding:8px;border:1px solid #334155;text-align:center">ESTADO</th>
                        <th style="padding:8px;border:1px solid #334155;text-align:left">DETALLE / FALTANTES</th>
                    </tr>
                </thead>
                <tbody>`;

            for (const emp of list) {
                const sedeSelect = `<select data-sede-dni="${escHtml(emp.dni)}" style="background:#0f172a;color:#93c5fd;border:1px solid #334155;border-radius:5px;padding:2px 5px;font-size:11px;font-weight:700">
                    ${SEDES_ORDER.map((s) => `<option value="${s}" ${emp.sede === s ? 'selected' : ''}>${s}</option>`).join('')}
                </select>`;

                const slotCells = allSlots.map((slot) => {
                    const d = pickBestDocForSlot(emp.docs, slot.match);
                    if (!d) {
                        const isCore = CORE_DOCS.some((c) => c.key === slot.key);
                        return isCore
                            ? `<td style="padding:5px;border:1px solid #1e293b;text-align:center;background:rgba(127,29,29,0.22)"><span style="color:#fca5a5;font-weight:700;font-size:10.5px">FALTA</span></td>`
                            : `<td style="padding:5px;border:1px solid #1e293b;text-align:center;color:#475569">—</td>`;
                    }
                    const dlAttr = d.isDownloadable
                        ? `data-dl-id="${escHtml(d.id)}" data-dl-dni="${escHtml(emp.dni)}" data-dl-doc="${escHtml(d.documento)}" data-dl-exp="${escHtml(d.fechaValida)}" style="cursor:pointer" title="Inicio/Validez: ${escHtml(d.fechaDocumento)} → Vence: ${escHtml(d.fechaValida)} (${escHtml(d.statusDoc)}). Clic para descargar PDF limpio"`
                        : `title="Inicio: ${escHtml(d.fechaDocumento)} → Vence: ${escHtml(d.fechaValida)} (Inducción por calificación, no descargable)"`;
                    return `<td ${dlAttr} style="padding:5px 4px;border:1px solid #1e293b;text-align:center">
                        ${stateBadgeHtml(d.evalState, d.fechaValida || d.statusDoc, d.evalState === 'AL_DIA' ? (d.isDownloadable ? '⬇ PDF' : 'OK') : d.evalLabel)}
                    </td>`;
                }).join('');

                const ovLabel = emp.overall === 'AL_DIA' ? '🟢 AL DÍA'
                    : emp.overall === 'POR_VENCER' ? '🟡 ATENCIÓN'
                    : emp.overall === 'SIN_REGISTRO' ? '⚪ SIN REGISTRO'
                    : '🔴 OBSERVADO';

                html += `<tr style="border-bottom:1px solid #1e293b;background:${emp.overall === 'AL_DIA' ? 'rgba(6,78,59,0.10)' : 'transparent'}">
                    <td style="padding:6px 8px;border:1px solid #1e293b">${sedeSelect}</td>
                    <td style="padding:6px 8px;border:1px solid #1e293b;font-family:monospace;font-weight:700;color:#cbd5e1">${escHtml(emp.dni)}</td>
                    <td style="padding:6px 8px;border:1px solid #1e293b">
                        <div style="font-weight:700;color:#f8fafc">${escHtml(emp.nombre)}</div>
                        <div style="font-size:10.5px;color:#94a3b8">${escHtml(emp.puesto)}${emp.portalName && emp.portalName !== emp.nombre ? ` · Portal: ${escHtml(emp.portalName)}` : ''}</div>
                    </td>
                    ${slotCells}
                    <td style="padding:6px 8px;border:1px solid #1e293b;text-align:center">${stateBadgeHtml(emp.overall, ovLabel)}</td>
                    <td style="padding:6px 8px;border:1px solid #1e293b;font-size:11px;color:${emp.issues.length ? '#fca5a5' : '#86efac'}">
                        ${emp.issues.length ? escHtml(emp.issues.join(' · ')) : 'Todos los documentos vigentes'}
                    </td>
                </tr>`;
            }

            html += `</tbody></table>`;
            ui.tableWrap.innerHTML = html;
        } else {
            // Vista Detallada (Sede | DNI | Trabajador | Documento | Fecha Inicio/Emisión | Fecha Validez/Vencimiento | Status Portal | Vigencia Enero 2027 | Descargar)
            let html = `<table style="width:100%;border-collapse:collapse;font-size:12px;color:#e2e8f0">
                <thead>
                    <tr style="background:#1e293b;position:sticky;top:0;z-index:2">
                        <th style="padding:8px 10px;border:1px solid #334155;text-align:left">SEDE</th>
                        <th style="padding:8px 10px;border:1px solid #334155;text-align:left">DNI</th>
                        <th style="padding:8px 10px;border:1px solid #334155;text-align:left">TRABAJADOR</th>
                        <th style="padding:8px 10px;border:1px solid #334155;text-align:left">DOCUMENTO</th>
                        <th style="padding:8px 10px;border:1px solid #334155;text-align:center">FECHA EMISIÓN / INICIO</th>
                        <th style="padding:8px 10px;border:1px solid #334155;text-align:center">FECHA VALIDEZ / VENCIMIENTO</th>
                        <th style="padding:8px 10px;border:1px solid #334155;text-align:center">STATUS PORTAL</th>
                        <th style="padding:8px 10px;border:1px solid #334155;text-align:center">ESTADO ENERO 2027</th>
                        <th style="padding:8px 10px;border:1px solid #334155;text-align:center">ARCHIVO</th>
                    </tr>
                </thead>
                <tbody>`;

            for (const emp of list) {
                if (!emp.docs.length) {
                    html += `<tr style="background:rgba(127,29,29,0.18)">
                        <td style="padding:6px 10px;border:1px solid #1e293b;font-weight:700;color:#93c5fd">${escHtml(emp.sede)}</td>
                        <td style="padding:6px 10px;border:1px solid #1e293b;font-family:monospace">${escHtml(emp.dni)}</td>
                        <td style="padding:6px 10px;border:1px solid #1e293b;font-weight:700">${escHtml(emp.nombre)}</td>
                        <td colspan="4" style="padding:6px 10px;border:1px solid #1e293b;color:#fca5a5;font-style:italic">${escHtml(emp.issues.join(' · '))}</td>
                        <td style="padding:6px 10px;border:1px solid #1e293b;text-align:center">${stateBadgeHtml('SIN_REGISTRO', 'SIN REGISTRO')}</td>
                        <td style="padding:6px 10px;border:1px solid #1e293b;text-align:center;color:#64748b">—</td>
                    </tr>`;
                    continue;
                }
                const docsSorted = emp.docs.slice().sort((a, b) => a.documento.localeCompare(b.documento, 'es'));
                for (const d of docsSorted) {
                    const dlBtn = d.isDownloadable
                        ? `<button data-dl-id="${escHtml(d.id)}" data-dl-dni="${escHtml(emp.dni)}" data-dl-doc="${escHtml(d.documento)}" data-dl-exp="${escHtml(d.fechaValida)}" style="background:#1e293b;color:#38bdf8;border:1px solid #0284c7;border-radius:6px;padding:3px 9px;font-size:11px;font-weight:600;cursor:pointer">⬇ PDF</button>`
                        : `<span style="color:#64748b;font-size:11px">Calificación</span>`;

                    html += `<tr>
                        <td style="padding:6px 10px;border:1px solid #1e293b;font-weight:700;color:#93c5fd">${escHtml(emp.sede)}</td>
                        <td style="padding:6px 10px;border:1px solid #1e293b;font-family:monospace">${escHtml(emp.dni)}</td>
                        <td style="padding:6px 10px;border:1px solid #1e293b;font-weight:600">${escHtml(emp.nombre)}</td>
                        <td style="padding:6px 10px;border:1px solid #1e293b">${escHtml(d.documento)}</td>
                        <td style="padding:6px 10px;border:1px solid #1e293b;text-align:center;font-family:monospace">${escHtml(d.fechaDocumento || '-')}</td>
                        <td style="padding:6px 10px;border:1px solid #1e293b;text-align:center;font-family:monospace;font-weight:700">${escHtml(d.fechaValida || '-')}</td>
                        <td style="padding:6px 10px;border:1px solid #1e293b;text-align:center">${escHtml(d.statusDoc)}</td>
                        <td style="padding:6px 10px;border:1px solid #1e293b;text-align:center">${stateBadgeHtml(d.evalState, d.evalLabel)}</td>
                        <td style="padding:6px 10px;border:1px solid #1e293b;text-align:center">${dlBtn}</td>
                    </tr>`;
                }
            }

            html += `</tbody></table>`;
            ui.tableWrap.innerHTML = html;
        }

        // Eventos cambio de sede inline
        ui.tableWrap.querySelectorAll('select[data-sede-dni]').forEach((sel) => {
            sel.addEventListener('change', (ev) => {
                const dni = ev.target.getAttribute('data-sede-dni');
                const newSede = ev.target.value;
                const emp = roster.find((x) => x.dni === dni);
                if (emp) {
                    emp.sede = newSede;
                    savedSedes[dni] = newSede;
                    try { localStorage.setItem(STORAGE_SEDES_KEY, JSON.stringify(savedSedes)); } catch (e) {}
                    renderTables();
                }
            });
        });

        // Eventos descarga individual limpia
        ui.tableWrap.querySelectorAll('[data-dl-id]').forEach((el) => {
            el.addEventListener('click', async () => {
                const id = el.getAttribute('data-dl-id');
                const dni = el.getAttribute('data-dl-dni');
                const docName = el.getAttribute('data-dl-doc');
                const exp = el.getAttribute('data-dl-exp');
                const emp = roster.find((x) => x.dni === dni);
                try {
                    ui.statusText.textContent = `Descargando ${docName} de ${emp ? emp.nombre : dni}...`;
                    const resp = await fetch(`${DOWNLOAD_BASE_URL}?param=personalTipoDoc&param1=${encodeURIComponent(id)}&param2=${encodeURIComponent(dni)}`, {
                        credentials: 'same-origin'
                    });
                    const buf = new Uint8Array(await resp.arrayBuffer());
                    const cleaned = cleanArcaFileBytes(buf);
                    if (!cleaned.valid) {
                        alert(`⚠️ El documento "${docName}" (ID ${id}) no tiene un archivo PDF válido adjunto en el servidor (${cleaned.reason}).`);
                        return;
                    }
                    const fname = `${safeFilePart(emp ? emp.sede : 'SEDE')}_${safeFilePart(emp ? emp.nombre : dni)}_${dni}_${safeFilePart(docName)}_vence_${safeFilePart(exp || 's_f')}.${cleaned.ext}`;
                    triggerBlobDownload(new Blob([cleaned.data], { type: 'application/pdf' }), fname);
                    ui.statusText.textContent = `✅ Archivo descargado y reparado: ${fname}`;
                } catch (err) {
                    alert('Error al descargar el archivo: ' + err.message);
                }
            });
        });
    }

    // =========================================================================
    // DESCARGA MASIVA (.ZIP Y CARPETA LOCAL)
    // =========================================================================
    function collectDocsToDownload() {
        const onlyValid = ui.dlScope.value === 'VALID_ONLY';
        const items = [];
        for (const emp of getSortedRoster()) {
            for (const d of emp.docs) {
                if (!d.isDownloadable || !d.id) continue;
                if (onlyValid && d.evalState === 'VENCIDO') continue;
                items.push({ emp, doc: d });
            }
        }
        return items;
    }

    async function downloadAllAsZip() {
        const items = collectDocsToDownload();
        if (!items.length) {
            alert('No hay documentos descargables con el filtro seleccionado.');
            return;
        }

        cancelDownloadRequested = false;
        ui.btnCancelDl.style.display = 'inline-block';
        ui.btnZipAll.disabled = true;
        ui.btnFolder.disabled = true;

        const zipEntries = [];
        const enc = new TextEncoder();
        // Incluir reportes Excel y CSV en la raíz del ZIP
        zipEntries.push({
            path: 'Documentos_Arca_SCTR_Enero2027/00_REPORTE_DOCUMENTOS_POR_SEDE.xls',
            data: enc.encode(buildExcelHtmlContent())
        });
        zipEntries.push({
            path: 'Documentos_Arca_SCTR_Enero2027/00_REPORTE_DOCUMENTOS_POR_SEDE.csv',
            data: enc.encode(buildCsvContent())
        });

        let okFiles = 0;
        let skippedFiles = 0;
        const errorsLog = [];

        for (let i = 0; i < items.length; i++) {
            if (cancelDownloadRequested) break;
            const { emp, doc } = items[i];
            const pct = ((i + 1) / items.length) * 100;
            setProgress(pct, `Descargando (${i + 1}/${items.length}): [${emp.sede}] ${emp.nombre} — ${doc.documento}...`);

            try {
                const url = `${DOWNLOAD_BASE_URL}?param=personalTipoDoc&param1=${encodeURIComponent(doc.id)}&param2=${encodeURIComponent(emp.dni)}`;
                const resp = await fetch(url, { credentials: 'same-origin' });
                if (!resp.ok) throw new Error('HTTP ' + resp.status);
                const rawBytes = new Uint8Array(await resp.arrayBuffer());
                const cleaned = cleanArcaFileBytes(rawBytes);

                if (cleaned.valid) {
                    const folderEmp = `${safeFilePart(emp.nombre)}_${emp.dni}`;
                    const statusTag = doc.evalState === 'VENCIDO' ? '_VENCIDO' : '';
                    const fileName = `${safeFilePart(doc.documento)}_${emp.dni}_vence_${safeFilePart(doc.fechaValida || 'sin_fecha')}${statusTag}.${cleaned.ext}`;
                    zipEntries.push({
                        path: `Documentos_Arca_SCTR_Enero2027/${safeFilePart(emp.sede)}/${folderEmp}/${fileName}`,
                        data: cleaned.data
                    });
                    okFiles++;
                } else {
                    skippedFiles++;
                    errorsLog.push(`${emp.sede} | ${emp.dni} | ${emp.nombre} | ${doc.documento} (ID ${doc.id}): ${cleaned.reason}`);
                }
            } catch (err) {
                skippedFiles++;
                errorsLog.push(`${emp.sede} | ${emp.dni} | ${emp.nombre} | ${doc.documento} (ID ${doc.id}): ${err.message}`);
            }

            // Pausa breve para no saturar el bloqueo de sesión de ASP.NET
            await new Promise((r) => setTimeout(r, 45));
        }

        if (errorsLog.length) {
            zipEntries.push({
                path: 'Documentos_Arca_SCTR_Enero2027/00_ARCHIVOS_SIN_ADJUNTO_O_ERROR.txt',
                data: enc.encode(errorsLog.join('\r\n'))
            });
        }

        ui.btnCancelDl.style.display = 'none';
        ui.btnZipAll.disabled = false;
        ui.btnFolder.disabled = false;

        if (cancelDownloadRequested) {
            setProgress(0, 'Descarga cancelada por el usuario.');
            return;
        }

        setProgress(100, `Empaquetando ${okFiles} PDFs limpios en archivo .ZIP...`);
        const zipBlob = buildZipBlob(zipEntries);
        const zipName = `Documentos_Arca_SCTR_Enero2027_${new Date().toISOString().slice(0, 10)}.zip`;
        triggerBlobDownload(zipBlob, zipName);
        setProgress(100, `✅ ¡Listo! ZIP descargado (${okFiles} documentos guardados${skippedFiles ? `, ${skippedFiles} sin archivo` : ''}).`);
        ui.statusText.textContent = `✅ Respaldo completo descargado: ${zipName}`;
    }

    async function saveDirectlyToLocalFolder() {
        if (typeof window.showDirectoryPicker !== 'function') {
            alert('Tu navegador no soporta escritura directa en carpeta. Usa el botón "📦 Descargar PDFs en .ZIP" que funciona en todos los navegadores.');
            return;
        }
        const items = collectDocsToDownload();
        if (!items.length) {
            alert('No hay documentos descargables con el filtro seleccionado.');
            return;
        }

        let rootDir;
        try {
            rootDir = await window.showDirectoryPicker({ mode: 'readwrite' });
        } catch (e) {
            return; // Usuario canceló el selector
        }

        cancelDownloadRequested = false;
        ui.btnCancelDl.style.display = 'inline-block';
        ui.btnZipAll.disabled = true;
        ui.btnFolder.disabled = true;

        // Guardar reporte Excel y CSV en la carpeta raíz elegida
        const writeTextFile = async (dirHandle, name, content) => {
            const fh = await dirHandle.getFileHandle(name, { create: true });
            const w = await fh.createWritable();
            await w.write(content);
            await w.close();
        };
        await writeTextFile(rootDir, '00_REPORTE_DOCUMENTOS_POR_SEDE.xls', buildExcelHtmlContent());
        await writeTextFile(rootDir, '00_REPORTE_DOCUMENTOS_POR_SEDE.csv', buildCsvContent());

        let okFiles = 0;
        let skippedFiles = 0;

        for (let i = 0; i < items.length; i++) {
            if (cancelDownloadRequested) break;
            const { emp, doc } = items[i];
            const pct = ((i + 1) / items.length) * 100;
            setProgress(pct, `Guardando en disco (${i + 1}/${items.length}): [${emp.sede}] ${emp.nombre} — ${doc.documento}...`);

            try {
                const url = `${DOWNLOAD_BASE_URL}?param=personalTipoDoc&param1=${encodeURIComponent(doc.id)}&param2=${encodeURIComponent(emp.dni)}`;
                const resp = await fetch(url, { credentials: 'same-origin' });
                if (!resp.ok) throw new Error('HTTP ' + resp.status);
                const rawBytes = new Uint8Array(await resp.arrayBuffer());
                const cleaned = cleanArcaFileBytes(rawBytes);

                if (cleaned.valid) {
                    const sedeDir = await rootDir.getDirectoryHandle(safeFilePart(emp.sede), { create: true });
                    const empDir = await sedeDir.getDirectoryHandle(`${safeFilePart(emp.nombre)}_${emp.dni}`, { create: true });
                    const statusTag = doc.evalState === 'VENCIDO' ? '_VENCIDO' : '';
                    const fileName = `${safeFilePart(doc.documento)}_${emp.dni}_vence_${safeFilePart(doc.fechaValida || 'sin_fecha')}${statusTag}.${cleaned.ext}`;
                    const fh = await empDir.getFileHandle(fileName, { create: true });
                    const writable = await fh.createWritable();
                    await writable.write(cleaned.data);
                    await writable.close();
                    okFiles++;
                } else {
                    skippedFiles++;
                }
            } catch (err) {
                skippedFiles++;
            }
            await new Promise((r) => setTimeout(r, 40));
        }

        ui.btnCancelDl.style.display = 'none';
        ui.btnZipAll.disabled = false;
        ui.btnFolder.disabled = false;
        setProgress(100, `✅ Guardados ${okFiles} PDFs limpios en tu carpeta local (${skippedFiles} omitidos).`);
    }

    ui.btnCancelDl.addEventListener('click', () => {
        cancelDownloadRequested = true;
    });

    ui.btnExcel.addEventListener('click', () => {
        const blob = new Blob(['\uFEFF' + buildExcelHtmlContent()], { type: 'application/vnd.ms-excel;charset=utf-8' });
        triggerBlobDownload(blob, `Reporte_Arca_SCTR_Enero2027_${new Date().toISOString().slice(0, 10)}.xls`);
    });

    ui.btnCsv.addEventListener('click', () => {
        const blob = new Blob([buildCsvContent()], { type: 'text/csv;charset=utf-8' });
        triggerBlobDownload(blob, `Reporte_Arca_SCTR_Enero2027_${new Date().toISOString().slice(0, 10)}.csv`);
    });

    ui.btnZipAll.addEventListener('click', downloadAllAsZip);
    ui.btnFolder.addEventListener('click', saveDirectlyToLocalFolder);

    ui.btnCopyErp.addEventListener('click', async () => {
        const payload = {
            source: 'arca_continental_sctr_audit',
            ref_period: '2027-01',
            generated_at: new Date().toISOString(),
            employees: getSortedRoster().map((e) => ({
                dni: e.dni,
                full_name: e.nombre,
                sede: e.sede,
                position: e.puesto,
                overall: e.overall,
                issues: e.issues,
                docs: e.docs
            }))
        };
        const txt = JSON.stringify(payload);
        try {
            await navigator.clipboard.writeText(txt);
            ui.btnCopyErp.textContent = '✅ ¡Copiado!';
            setTimeout(() => { ui.btnCopyErp.textContent = '🔄 Copiar para ERP'; }, 2000);
        } catch (err) {
            prompt('Copia este JSON para pegarlo en Nicole ERP:', txt);
        }
    });

    // =========================================================================
    // EJECUCIÓN DE LA AUDITORÍA SOBRE LOS 32 EMPLEADOS DEL SCTR ENERO 2027
    // =========================================================================
    (async function runAudit() {
        let completed = 0;
        let errors = 0;

        for (const emp of roster) {
            completed++;
            setProgress((completed / roster.length) * 100, `Consultando portal Arca (${completed}/${roster.length}): [${emp.sede}] ${emp.nombre} (DNI ${emp.dni})...`);
            try {
                const rawDocs = await fetchWorkerDocs(emp.dni);
                emp.docs = rawDocs.map(evaluateDocument);
                if (emp.docs.length > 0 && !emp.portalName) {
                    emp.portalName = emp.docs[0].nombrePortal;
                    emp.inPortalDropdown = true;
                }
                evaluateEmployee(emp);
            } catch (err) {
                errors++;
                emp.docs = [];
                emp.overall = 'OBSERVADO';
                emp.issues = ['Error consultando portal: ' + err.message];
            }
            // Pequeña pausa para mantener sesión estable en IIS / ASP.NET
            await new Promise((r) => setTimeout(r, 35));
        }

        renderKpis();
        renderTables();

        [ui.btnExcel, ui.btnCsv, ui.btnZipAll, ui.btnFolder, ui.btnCopyErp].forEach((b) => {
            b.disabled = false;
            b.style.opacity = '1';
        });

        const totalDocs = roster.reduce((acc, e) => acc + e.docs.length, 0);
        setProgress(100, `✅ Auditoría completada: 32 empleados del SCTR Enero 2027 verificados (${totalDocs} documentos encontrados${errors ? `, ${errors} errores` : ''}).`);
        ui.statusText.textContent = `Vigencia evaluada contra SCTR Enero 2027 (${REF_START} al ${REF_END}) · Haz clic en "📊 Descargar Excel" o "📦 Descargar PDFs en .ZIP"`;
    })();
})();
