import React, { useEffect, useRef } from 'react';
import { ShieldCheck, X, Cookie } from 'lucide-react';
import { whatsappLink } from './WhatsApp';

// --- Banner de consentimento (LGPD) ---
export function ConsentBanner({ onAccept, onReject, onOpenPrivacy }) {
  return (
    <div
      className="consent-banner"
      role="region"
      aria-label="Preferências de cookies e privacidade"
    >
      <div className="consent-banner-inner">
        <div className="flex items-start gap-3 min-w-0">
          <span className="consent-banner-icon" aria-hidden="true">
            <Cookie className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm text-gray-200 leading-relaxed">
              Uso apenas o essencial para o site funcionar. Com a sua autorização, uso também o
              Google Analytics para entender o que é útil — sem vender dados e sem anúncios.
            </p>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="mt-1 text-xs font-semibold text-[#C8A76B] hover:text-[#DFCA9B] underline underline-offset-2"
            >
              Política de privacidade
            </button>
          </div>
        </div>

        <div className="consent-banner-actions">
          <button type="button" onClick={onAccept} className="consent-btn consent-btn--primary">
            Aceitar análise
          </button>
          <button type="button" onClick={onReject} className="consent-btn consent-btn--ghost">
            Somente essenciais
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Modal de política de privacidade ---
export function PrivacyModal({ open, onClose, onOpenConsent }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocused = useRef(null);

  useEffect(() => {
    if (!open) return;

    lastFocused.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => closeRef.current && closeRef.current.focus(), 30);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (lastFocused.current && typeof lastFocused.current.focus === 'function') {
        lastFocused.current.focus();
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="privacy-overlay" role="presentation" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-title"
        className="privacy-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="privacy-dialog-header">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-4 h-4 text-[#C8A76B] shrink-0" />
            <h2 id="privacy-title" className="text-base sm:text-lg font-bold text-[#F4EFEA] truncate">
              Política de Privacidade
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="privacy-close"
            aria-label="Fechar política de privacidade"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="privacy-dialog-body">
          <p className="text-xs text-gray-400">
            Última atualização: dezembro de 2026. Este texto descreve como os dados enviados por este
            site são tratados, em linha com a Lei Geral de Proteção de Dados (Lei 13.709/2018).
          </p>

          <section>
            <h3>1. Quem trata os dados</h3>
            <p>
              O tratamento é realizado por <strong>CelAntunes Tecnologia Comercio LTDA</strong>,
              inscrita no CNPJ sob o nº <strong>58.881.369/0001-05</strong>, atuando sob o nome
              fantasia <strong>ARCA Intelligence</strong>, responsável pelo conteúdo deste site. Para
              qualquer assunto relacionado à privacidade, o contato é feito diretamente pelo WhatsApp
              informado no rodapé.
            </p>
          </section>

          <section>
            <h3>2. Quais dados são coletados</h3>
            <p>
              Apenas os dados que você decide enviar nos formulários de diagnóstico ou de parceria:
              nome e cargo, empresa, e-mail corporativo, WhatsApp e as informações profissionais ou
              sobre o momento atual da operação. Também registro a data do envio e o seu
              consentimento para este atendimento.
            </p>
            <p>
              Se você autorizar o uso de análise, são coletados dados de navegação agregados
              (páginas visitadas, origem do acesso, tipo de dispositivo e região aproximada).
            </p>
          </section>

          <section>
            <h3>3. Para que os dados são usados</h3>
            <p>
              Exclusivamente para responder à sua solicitação, preparar a sessão de diagnóstico
              estratégico e manter a comunicação comercial relacionada a ela. Os dados não são
              vendidos, alugados ou usados para anúncios de terceiros.
            </p>
          </section>

          <section>
            <h3>4. Compartilhamento e operadores</h3>
            <p>
              O formulário é processado por um fluxo de automação próprio (n8n) hospedado em
              provedor de infraestrutura, usado apenas para receber e organizar as solicitações.
              Provedores de hospedagem, e-mail e análise podem processar dados como operadores,
              sempre limitados à finalidade descrita aqui.
            </p>
          </section>

          <section>
            <h3>5. Cookies e análise de audiência</h3>
            <p>
              O site funciona sem cookies de análise por padrão. Somente após o seu consentimento
              explícito o Google Analytics 4 é carregado, podendo gravar os cookies{' '}
              <code>_ga</code>, <code>_ga_*</code> e <code>_gid</code>. O IP é anonimizado e não há
              uso de dados para publicidade.
            </p>
            <p>
              Você pode recusar ou revogar a autorização a qualquer momento em{' '}
              <button type="button" onClick={onOpenConsent} className="privacy-inline-link">
                Preferências de cookies
              </button>
              , no rodapé. A revogação interrompe a medição e remove os cookies de análise já
              gravados.
            </p>
          </section>

          <section>
            <h3>6. Por quanto tempo ficam armazenados</h3>
            <p>
              As solicitações de contato são mantidas pelo tempo necessário ao atendimento e ao
              cumprimento de obrigações legais. Depois disso, são eliminadas ou anonimizadas.
            </p>
          </section>

          <section>
            <h3>7. Seus direitos</h3>
            <p>
              Você pode solicitar confirmação de tratamento, acesso, correção, anonimização,
              portabilidade ou exclusão dos seus dados, além de revogar o consentimento. Basta
              pedir pelo WhatsApp e a solicitação será atendida nos prazos legais.
            </p>
            <a
              href={whatsappLink('Olá! Gostaria de exercer um direito relacionado aos meus dados pessoais (LGPD).')}
              target="_blank"
              rel="noopener noreferrer"
              className="privacy-whatsapp-link"
            >
              Solicitar pelo WhatsApp
            </a>
          </section>

          <section>
            <h3>8. Segurança</h3>
            <p>
              O site é servido por HTTPS e o acesso às solicitações é restrito. Nenhum envio pela
              internet é totalmente livre de risco, mas são adotadas medidas técnicas e
              organizacionais compatíveis com o volume e a sensibilidade dos dados tratados.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
