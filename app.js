document.addEventListener('DOMContentLoaded', () => {
  // 1. NAVEGACIÓN ENTRE LOS 3 SEGMENTOS (Pestañas accesibles)
  const tabTriggers = document.querySelectorAll('.tab-trigger');
  const segmentPanels = document.querySelectorAll('.segment-panel');

  tabTriggers.forEach(tab => {
    tab.addEventListener('click', () => {
      // Desactivar todas las pestañas y paneles
      tabTriggers.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      segmentPanels.forEach(panel => panel.classList.remove('active'));

      // Activar la pestaña seleccionada
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const targetId = tab.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');
    });
  });

  // 2. CONTROLES GLOBALES DE ACCESIBILIDAD (Letra Grande y Alto Contraste)
  const btnFont = document.getElementById('btn-font');
  const btnContrast = document.getElementById('btn-contrast');

  btnFont.addEventListener('click', () => {
    const isPressed = document.body.classList.toggle('large-text');
    btnFont.setAttribute('aria-pressed', String(isPressed));
  });

  btnContrast.addEventListener('click', () => {
    const isPressed = document.body.classList.toggle('high-contrast');
    btnContrast.setAttribute('aria-pressed', String(isPressed));
  });

  // 3. INTERACCIONES PANTALLA 1: BUSCADORES EN MOVILIDAD
  const iaFeedbackBox = document.getElementById('ia-feedback-box');

  document.getElementById('btn-explain-ia').addEventListener('click', () => {
    iaFeedbackBox.classList.remove('hidden');
    iaFeedbackBox.textContent = 'Explicación IA: Este puesto coincide con tu experiencia técnica, ofrece S/ 2,400 (supera tu mínimo de S/ 2,200) y está a 25 min de Lima Sur.';
  });

  document.getElementById('btn-edit-criteria').addEventListener('click', () => {
    const criteriaText = document.getElementById('ia-criteria-text');
    criteriaText.textContent = 'Criterio actualizado: Técnico TI · Mín. S/ 2,400 · Todo Lima (Control aplicado ✓)';
    iaFeedbackBox.classList.remove('hidden');
    iaFeedbackBox.textContent = 'Preferencias actualizadas al instante. Las recomendaciones se han recalibrado.';
  });

  // Postulación en 1 toque + Prevención de reenvío duplicado
  const btnApplyFast = document.getElementById('btn-apply-fast');
  btnApplyFast.addEventListener('click', () => {
    btnApplyFast.textContent = '✓ POSTULACIÓN ENVIADA';
    btnApplyFast.disabled = true;

    const receiptStatus = document.getElementById('receipt-status');
    receiptStatus.textContent = 'Recibo #CE-905 emitido ahora · Soporte Redes Jr. (Botón bloqueado para evitar duplicados)';
  });

  // Guardar vacante en bandeja
  let savedCount = 3;
  const btnSaveJob = document.getElementById('btn-save-job');
  btnSaveJob.addEventListener('click', () => {
    savedCount += 1;
    btnSaveJob.textContent = '✓ Guardado';
    document.getElementById('saved-counter').textContent = `Guardados (${savedCount})`;
  });

  // 4. INTERACCIONES PANTALLA 2: ESPECIALISTAS Y SIMULADOR IA
  const chkSimulate = document.getElementById('chk-simulate-cert');
  const simImpact = document.getElementById('sim-impact');
  const ofertaBReq = document.getElementById('oferta-b-req');

  chkSimulate.addEventListener('change', (e) => {
    if (e.target.checked) {
      simImpact.textContent = 'Simulación activa: ¡Compatibilidad sube al 98% en puestos Senior!';
      ofertaBReq.textContent = '✓ Cumples (Con Cert. PMP simulada)';
      ofertaBReq.className = 'status-ok';
    } else {
      simImpact.textContent = '+18% acceso a puestos Senior (Compatibilidad actual: 82%)';
      ofertaBReq.textContent = '! Falta Cert. PMP';
      ofertaBReq.className = 'status-warn';
    }
  });

  document.getElementById('btn-dismiss-ia').addEventListener('click', () => {
    chkSimulate.checked = false;
    simImpact.textContent = 'Sugerencia descartada por el usuario. Buscando rutas alternativas...';
  });

  // 5. INTERACCIONES PANTALLA 3: SENIOR / BÓVEDA DE PRIVACIDAD
  const vaultState = { cv: true, dni: false };

  document.querySelectorAll('[data-doc]').forEach(btn => {
    btn.addEventListener('click', () => {
      const docKey = btn.getAttribute('data-doc');
      vaultState[docKey] = !vaultState[docKey];

      if (docKey === 'cv') {
        const label = document.getElementById('status-doc-cv');
        label.textContent = vaultState.cv
          ? 'Estado: Visible solo si yo postulo [ACTIVO]'
          : 'Estado: OCULTO (Nadie puede verlo) [PRIVADO]';
        label.className = vaultState.cv ? 'status-ok' : 'status-warn';
      } else {
        const label = document.getElementById('status-doc-dni');
        label.textContent = vaultState.dni
          ? 'Estado: Visible solo con autorización expresa [ACTIVO]'
          : 'Estado: OCULTO (Nadie puede verlo) [PRIVADO]';
        label.className = vaultState.dni ? 'status-ok' : 'status-warn';
      }
    });
  });

  // Asistente guiado y diccionario sencillo
  document.getElementById('btn-voice-sim').addEventListener('click', () => {
    const resultBox = document.getElementById('senior-jobs-result');
    resultBox.classList.remove('hidden');
    resultBox.textContent = 'Transcripción detectada: "Trabajé 15 años atendiendo clientes y ordenando almacén". Confirma tus habilidades abajo.';
  });

  document.getElementById('btn-find-senior-jobs').addEventListener('click', () => {
    const resultBox = document.getElementById('senior-jobs-result');
    resultBox.classList.remove('hidden');
    resultBox.innerHTML = '<strong>4 puestos compatibles encontrados:</strong> 1) Anfitrión de Atención al Cliente (Turno mañana) · 2) Encargado de Control de Inventario.';
  });

  document.getElementById('btn-dictionary').addEventListener('click', () => {
    document.getElementById('dictionary-box').classList.toggle('hidden');
  });
});

// Funciones globales para botones de la tabla comparativa
function confirmarPostulacion(nombreOferta) {
  const feedback = document.getElementById('compare-feedback');
  feedback.classList.remove('hidden');
  feedback.textContent = `✓ Postulación confirmada para "${nombreOferta}". Se ha añadido a tu Línea de Tiempo de Selección.`;
}

function verificarBrecha() {
  const feedback = document.getElementById('compare-feedback');
  feedback.classList.remove('hidden');
  feedback.textContent = 'Prevención de errores: La Oferta B exige Certificación PMP vigente. Puedes simularla en el panel izquierdo antes de postular.';
}